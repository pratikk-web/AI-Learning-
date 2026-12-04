"use client";
import React, { useEffect, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Book,
  Briefcase,
  TrendingUp,
  Heart,
  Clock,
  Globe,
  AlertTriangle,
  Award,
  Target,
  Star,
  Users,
  DollarSign,
  Calendar,
  MapPin,
  CheckCircle,
  ToggleLeft,
  ToggleRight,
  Video,
  Brain,
  User,
} from "lucide-react";
import { getRoadmap } from "@/firebase/recommendations/read";
import { getUserAssessment } from "@/firebase/assessment/read";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import Loading from "@/app/loading";
import Link from "next/link";
import RoadmapGraph from "@/components/RoadmapGraph";
import { generateCareerVideo, mockGenerateVideo } from "@/models/heyGen";
import { Button } from "@heroui/react";

const CareerRoadmap = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [viewMode, setViewMode] = useState('traditional'); // 'traditional' or 'graph'
  const user = useSelector((state) => state?.user);
  const recommendations = data;
  const [expandedPrimary, setExpandedPrimary] = useState(0);
  const [expandedSecondary, setExpandedSecondary] = useState(null);
  const [expandedSubfield, setExpandedSubfield] = useState(null);
  const [isClient, setIsClient] = useState(false);
  const [videoGenerating, setVideoGenerating] = useState(null);
  const [assessmentData, setAssessmentData] = useState(null);

  // Handle client-side mounting
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    // Only fetch data on client side when user is available
    if (!isClient || !user?.uid) return;

    (async () => {
      setIsLoading(true);
      try {
        // Fetch both roadmap and assessment data
        const [roadmapRes, assessmentRes] = await Promise.all([
          getRoadmap({ uid: user.uid }),
          getUserAssessment({ uid: user.uid })
        ]);
        
        setData(roadmapRes);
        setAssessmentData(assessmentRes);
        console.log("Roadmap data:", roadmapRes);
        console.log("Assessment data:", assessmentRes);
      } catch (error) {
        console.log("error", error);
        toast.error(error);
        setError(
          "roadmap is not generated please generate roadmap form assessment"
        );
      } finally {
        setIsLoading(false);
      }
    })();
  }, [user?.uid, isClient]);

  const StudentProfile = ({ assessmentData }) => {
  if (!assessmentData?.answers) return null;

  const { answers } = assessmentData;
  
  return (
    <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-6 mb-8 border border-purple-200">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
          <User className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">Your Personalized Career Roadmap</h2>
          <p className="text-sm text-gray-600">Tailored specifically to your interests and abilities</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-4 h-4 text-purple-500" />
            <span className="font-medium text-gray-700">Top Interests</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {answers.interests?.slice(0, 3).map((interest, index) => (
              <span key={index} className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-full">
                {interest}
              </span>
            ))}
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-purple-500" />
            <span className="font-medium text-gray-700">Career Goals</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {answers.career_goals?.slice(0, 2).map((goal, index) => (
              <span key={index} className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-full">
                {goal}
              </span>
            ))}
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-4 h-4 text-purple-500" />
            <span className="font-medium text-gray-700">Learning Style</span>
          </div>
          <span className="text-sm text-gray-600">
            {answers.learning_preference || "Visual Learner"}
          </span>
        </div>
      </div>
    </div>
  );
};

  const getColorByScore = (score) => {
    if (score >= 80) return "bg-gradient-to-r from-green-500 to-emerald-600 text-white";
    if (score >= 60) return "bg-gradient-to-r from-blue-500 to-indigo-600 text-white";
    if (score >= 40) return "bg-gradient-to-r from-yellow-500 to-orange-600 text-white";
    return "bg-gradient-to-r from-gray-400 to-gray-600 text-white";
  };

  // Helper function to normalize matchScore to 0-100 range
  const normalizeMatchScore = (score) => {
    if (!score && score !== 0) return 75; // Default fallback
    const num = parseFloat(score);
    if (isNaN(num)) return 75;
    
    // If score is 0-1 (decimal), multiply by 100
    if (num <= 1) return Math.round(num * 100);
    // If score is 0-100, return as-is
    if (num <= 100) return Math.round(num);
    // If somehow greater than 100, cap at 100
    return 100;
  };

  const generateCareerVideo = async (careerTitle, careerData) => {
    try {
      setVideoGenerating(careerTitle);
      toast.loading("Generating video explanation...");
      
      // Use mock function for development, switch to real API when available
      const result = await mockGenerateVideo(careerData);
      
      if (result.video_id) {
        toast.success("Video generation started! Redirecting...");
        // Redirect to video page
        setTimeout(() => {
          window.open(`/video/${result.video_id}`, '_blank');
        }, 1500);
      }
    } catch (error) {
      console.error("Error generating video:", error);
      toast.error("Failed to generate video");
    } finally {
      setVideoGenerating(null);
    }
  };

  const SkillBadge = ({ skill, technologies, proficiencyLevel }) => (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-3 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center mb-3">
        <span className="font-semibold text-gray-800">{skill}</span>
        <span
          className={`text-xs px-3 py-1 rounded-full font-medium ${proficiencyLevel === "Advanced"
              ? "bg-green-100 text-green-700"
              : proficiencyLevel === "Intermediate"
                ? "bg-blue-100 text-blue-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
        >
          {proficiencyLevel}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {technologies?.map((tech, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="text-xs bg-gray-100 text-gray-700 border border-gray-200 rounded-full px-3 py-1">
              {tech}
            </span>
            <Link
              href={`/my-courses/create-course?c=${tech}`}
              className="text-xs text-blue-600 hover:text-blue-800 underline"
            >
              Add Course
            </Link>
          </div>
        ))}
      </div>
    </div>
  );

  const RoadmapFlow = ({ careerPath }) => {
    if (!careerPath?.subFields?.length) return null;

    return (
      <div className="relative py-8">
        {/* Timeline Line */}
        <div className="absolute left-1/2 top-16 bottom-16 w-[3px] -translate-x-1/2 bg-gradient-to-b from-purple-500 to-purple-400"></div>

        {/* Career Node */}
        <div className="flex justify-center mb-12 relative z-10">
          <div className="bg-purple-500 text-white px-8 py-3 rounded-xl shadow-xl font-bold text-lg">
            {careerPath.career}
          </div>
        </div>

        {/* Subfields */}
        {careerPath?.subFields?.map((sub, i) => {
          const isLeft = i % 2 === 0;

          return (
            <div
              key={i}
              className={`relative mb-10 md:mb-14 flex ${isLeft ? "justify-start" : "justify-end"
                }`}
            >
              {/* Dot */}
              <div className="absolute left-1/2 -translate-x-1/2 w-5 h-5 bg-purple-600 border-4 border-white rounded-full z-10"></div>

              {/* Card */}
              <div
                className={`w-full md:w-[42%] bg-white border border-purple-200 rounded-xl p-4 shadow-md hover:shadow-lg transition ${isLeft ? "mr-auto pr-6" : "ml-auto pl-6"
                  }`}
              >
                <h3 className="text-purple-700 font-semibold mb-1">
                  {sub.name}
                </h3>

                <p className="text-gray-600 text-sm mb-3">
                  {sub.description}
                </p>

                {/* Skills */}
                {sub?.requiredSkills?.technical?.slice(0, 3)?.map((s, idx) => (
                  <div key={idx} className="text-xs text-gray-700">
                    - {s.skill}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const CareerPathCard = ({
    careerPath,
    isExpanded,
    toggleExpanded,
    isPrimary,
  }) => {
    const normalizedScore = normalizeMatchScore(careerPath.matchScore);
    return (
    <div
      className={`mb-6 rounded-2xl overflow-hidden shadow-lg border ${isPrimary ? "border-purple-400" : "border-purple-300"
        }`}
    >
      <div
        className={`p-6 cursor-pointer ${isPrimary
            ? "bg-gradient-to-r from-purple-500 to-purple-400"
            : "bg-gradient-to-r from-purple-400 to-purple-300"
          } text-white`}
        onClick={toggleExpanded}
      >
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Briefcase className="mr-3" />
            <div>
              <h2 className={`text-2xl font-bold `}>{careerPath.career}</h2>
              <p className="text-sm text-purple-600 font-medium">
                Personalized based on your interests and skills
              </p>
            </div>
          </div>
          <div className="flex items-center">
            <div
              className={`px-3 py-1 rounded-full mr-4 ${getColorByScore(
                normalizedScore
              )}`}
            >
              <span className="font-bold">
                {normalizedScore}%
              </span>{" "}
              Match
            </div>
            {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="bg-white p-6">
          <div className="mb-4">
            <Button
              color="primary"
              variant="flat"
              size="sm"
              startContent={<Video className="w-4 h-4" />}
              onClick={(e) => {
                e.stopPropagation();
                generateCareerVideo(careerPath.career, {
                  title: careerPath.career,
                  description: careerPath.description || `Career path for ${careerPath.career}`,
                  match: `${normalizedScore}%`,
                  skills: careerPath.keySkills || []
                });
              }}
              loading={videoGenerating === careerPath.career}
            >
              {videoGenerating === careerPath.career ? "Generating..." : "Generate Video Explanation"}
            </Button>
          </div>
          <RoadmapFlow careerPath={careerPath} />
        </div>
      )}
    </div>
    );
  };

  // Additional Insights component
  const AdditionalInsights = () => (
      <div className="mt-8 bg-white rounded-2xl overflow-hidden shadow-lg border border-purple-200">
        <div className="p-6 bg-gradient-to-r from-purple-500 to-purple-400 text-white">
          <h2 className="text-2xl font-bold flex items-center">
            <Award className="mr-3" /> Additional Career Insights
          </h2>
        </div>
  
        <div className="p-6">
          {/* Career Progression */}
          <div className="mb-8">
            <h3 className="text-purple-800 font-semibold text-lg mb-4">
              Career Progression
            </h3>
  
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-0 w-1 bg-purple-200 h-full top-0 z-0"></div>
  
              {/* Year 1 */}
              <div className="relative z-10 mb-8 pl-8">
                <div className="absolute left-0 bg-purple-600 rounded-full w-6 h-6 flex items-center justify-center border-4 border-purple-100">
                  <span className="text-white text-xs font-bold">1</span>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                  <h4 className="text-purple-700 font-medium">
                    Year 1:{" "}
                    {recommendations?.additionalInsights?.careerProgression?.year1?.role || "Entry Level Position"}
                  </h4>
                  <p className="text-gray-700 mb-2">
                    <span className="font-medium">Focus:</span>{" "}
                    {recommendations?.additionalInsights?.careerProgression?.year1?.focus || "Building foundational skills"}
                  </p>
                  <p className="text-purple-800 font-medium">
                    {recommendations?.additionalInsights?.careerProgression?.year1?.expectedPackage || "Competitive entry-level salary"}
                  </p>
                </div>
              </div>
  
              {/* Year 3 */}
              <div className="relative z-10 mb-8 pl-8">
                <div className="absolute left-0 bg-purple-700 rounded-full w-6 h-6 flex items-center justify-center border-4 border-purple-100">
                  <span className="text-white text-xs font-bold">3</span>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                  <h4 className="text-purple-700 font-medium">
                    Year 3:{" "}
                    {recommendations?.additionalInsights?.careerProgression?.year3?.role || "Mid-Level Professional"}
                  </h4>
                  <p className="text-gray-700 mb-2">
                    <span className="font-medium">Focus:</span>{" "}
                    {recommendations?.additionalInsights?.careerProgression?.year3?.focus || "Specializing in core areas"}
                  </p>
                  <p className="text-purple-800 font-medium">
                    {recommendations?.additionalInsights?.careerProgression?.year3?.expectedPackage || "Professional level salary"}
                  </p>
                </div>
              </div>
  
              {/* Year 5 */}
              <div className="relative z-10 pl-8">
                <div className="absolute left-0 bg-purple-800 rounded-full w-6 h-6 flex items-center justify-center border-4 border-purple-100">
                  <span className="text-white text-xs font-bold">5</span>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                  <h4 className="text-purple-700 font-medium">
                    Year 5:{" "}
                    {recommendations?.additionalInsights?.careerProgression?.year5?.role || "Senior Professional"}
                  </h4>
                  <p className="text-gray-700 mb-2">
                    <span className="font-medium">Focus:</span>{" "}
                    {recommendations?.additionalInsights?.careerProgression?.year5?.focus || "Leadership and expertise"}
                  </p>
                  <p className="text-purple-800 font-medium">
                    {recommendations?.additionalInsights?.careerProgression?.year5?.expectedPackage || "Senior level compensation"}
                  </p>
                </div>
              </div>
            </div>
          </div>
  
          {/* Work-Life Balance */}
          <div>
            <h3 className="text-purple-800 font-semibold text-lg mb-4 flex items-center">
              <Heart className="mr-2" /> Work-Life Balance
            </h3>
  
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200 flex flex-col items-center">
                <Clock className="text-purple-600 mb-2" size={24} />
                <div className="text-center">
                  <h4 className="text-purple-700 font-medium text-sm mb-1">
                    Average Work Hours
                  </h4>
                  <p className="text-gray-700">
                    {recommendations?.additionalInsights?.workLifeBalance?.averageWorkHours || "40 hours per week"}
                  </p>
                </div>
              </div>
  
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200 flex flex-col items-center">
                <Globe className="text-purple-600 mb-2" size={24} />
                <div className="text-center">
                  <h4 className="text-purple-700 font-medium text-sm mb-1">
                    Remote Opportunities
                  </h4>
                  <p className="text-gray-700">
                    {recommendations?.additionalInsights?.workLifeBalance?.remoteOpportunities || "Growing remote work options"}
                  </p>
                </div>
              </div>
  
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200 flex flex-col items-center">
                <AlertTriangle className="text-purple-600 mb-2" size={24} />
                <div className="text-center">
                  <h4 className="text-purple-700 font-medium text-sm mb-1">
                    Stress Level
                  </h4>
                  <p className="text-gray-700">
                    {recommendations?.additionalInsights?.workLifeBalance?.stressLevel || "Moderate stress levels"}
                  </p>
                </div>
              </div>
            </div>
  
            <div>
              <h4 className="text-purple-700 font-medium mb-2">
                Tips for Balance
              </h4>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {recommendations?.additionalInsights?.workLifeBalance?.tips?.map(
                  (tip, index) => (
                    <li key={index}>{tip}</li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    );

  // Show loading until client-side hydration is complete and we have user data
  if (!isClient || isLoading || !user?.uid) {
    return <Loading />;
  }

  // Show personalized message if no data exists
  if (!data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="flex md:flex-row flex-col items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Your Career Roadmap</h1>
                <p className="text-gray-600">
                  Get personalized career paths based on your unique assessment results
                </p>
              </div>
              <Link
                href="/user/assessment"
                className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-400 transition-colors flex items-center gap-2"
              >
                <Target className="w-4 h-4" />
                Take Assessment
              </Link>
            </div>
          </div>
        </div>

        {/* Empty State */}
        <div className="max-w-4xl mx-auto py-16 px-4 text-center">
          <div className="bg-white rounded-2xl p-12 shadow-lg border border-purple-100">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Brain className="w-10 h-10 text-purple-500" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Your Personalized Roadmap Awaits
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Every student's career journey is unique. Complete our comprehensive assessment 
              to receive a roadmap tailored specifically to your interests, skills, and aspirations.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="w-6 h-6 text-purple-500" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Personal Interests</h3>
                <p className="text-sm text-gray-600">We analyze what you're passionate about</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Target className="w-6 h-6 text-purple-500" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Career Goals</h3>
                <p className="text-sm text-gray-600">Match your aspirations with real opportunities</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="w-6 h-6 text-purple-500" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Skill Development</h3>
                <p className="text-sm text-gray-600">Personalized learning paths for growth</p>
              </div>
            </div>

            <Link
              href="/user/assessment"
              className="inline-block px-8 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-400 transition-colors text-lg font-medium"
            >
              Start Your Assessment
            </Link>
          </div>
        </div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Error Loading Roadmap</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex md:flex-row flex-col items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Your Career Roadmap</h1>
              <p className="text-gray-600">
                Personalized career paths based on your assessment results
              </p>
            </div>
            <div className="flex gap-2 items-center">
              {/* View Mode Toggle */}
              
              <Link
                href="/assessment"
                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-400 transition-colors flex items-center gap-2"
              >
                <Target className="w-4 h-4" />
                Retake Assessment
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Student Profile Section */}
      <StudentProfile assessmentData={assessmentData} />

      {recommendations && (
        <div className="max-w-6xl mx-auto py-8 px-4">
          {viewMode === 'graph' ? (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Interactive Roadmap Graph</h2>
                <p className="text-gray-600">Visual representation of your career path with skills and technologies</p>
              </div>
              <RoadmapGraph recommendations={recommendations} />
              
              {/* Legend */}
              <div className="mt-6 bg-white rwounded-lg p-4 shadow-sm">
                <h3 className="font-semibold text-gray-800 mb-3">Legend</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-purple-100 border-2 border-purple-500 rounded"></div>
                    <span className="text-sm text-gray-700">Career</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-blue-100 border-2 border-blue-500 rounded"></div>
                    <span className="text-sm text-gray-700">Subfield</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-100 border-2 border-green-500 rounded"></div>
                    <span className="text-sm text-gray-700">Skill</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-orange-100 border-2 border-orange-500 rounded"></div>
                    <span className="text-sm text-gray-700">Technology</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-pink-100 border-2 border-pink-500 rounded"></div>
                    <span className="text-sm text-gray-700">Soft Skill</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Primary Career Paths */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                    <Star className="w-4 h-4 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Primary Career Recommendations</h2>
                </div>

                {recommendations?.primaryCareerPaths?.length > 0 ? (
                  recommendations.primaryCareerPaths.map((career, index) => (
                    <CareerPathCard
                      key={index}
                      careerPath={career}
                      isExpanded={expandedPrimary === index}
                      toggleExpanded={() =>
                        setExpandedPrimary(expandedPrimary === index ? null : index)
                      }
                      isPrimary={true}
                    />
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Brain className="w-12 h-12 mx-auto mb-4 text-purple-400" />
                    <p className="text-lg font-medium mb-2">Ready for Your Personalized Roadmap?</p>
                    <p>Complete your assessment to get career recommendations tailored specifically to you!</p>
                    <Link
                      href="/user/assessment"
                      className="inline-block mt-4 px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-400 transition-colors"
                    >
                      Take Assessment Now
                    </Link>
                  </div>
                )}
              </div>

              {/* Secondary Career Paths */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                    <Briefcase className="w-4 h-4 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Alternative Career Options</h2>
                </div>

                {recommendations?.secondaryCareerPaths?.length > 0 ? (
                  recommendations.secondaryCareerPaths.map((career, index) => (
                    <CareerPathCard
                      key={index}
                      careerPath={career}
                      isExpanded={expandedSecondary === index}
                      toggleExpanded={() =>
                        setExpandedSecondary(
                          expandedSecondary === index ? null : index
                        )
                      }
                      isPrimary={false}
                    />
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>More career options will appear once you complete your assessment.</p>
                  </div>
                )}
              </div>

              {/* Additional Insights */}
              <AdditionalInsights />
            </>
          )}
        </div>
      )}

      {!recommendations && (
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <div className="text-gray-400 text-6xl mb-4">🗺️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Roadmap Found</h2>
            <p className="text-gray-600 mb-6">
              Please complete your assessment to generate your personalized career roadmap
            </p>
            <Link
              href="/assessment"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
            >
              <Target className="w-4 h-4" />
              Start Assessment
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerRoadmap;