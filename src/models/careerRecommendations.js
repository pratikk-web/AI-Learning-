import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

const careerPromptTemplate = `
Based on the following student assessment answers, provide personalized career recommendations. 

Assessment Answers:
{answers}

Please provide a JSON response with the following structure:
{
  "careers": [
    {
      "title": "Career Title",
      "description": "Brief description of the career",
      "match": "percentage match (0-100)",
      "salary": "typical salary range",
      "growth": "job growth outlook",
      "education": "required education level",
      "skills": ["skill1", "skill2", "skill3"]
    }
  ],
  "courses": [
    {
      "title": "Course Title",
      "description": "Course description",
      "level": "Beginner/Intermediate/Advanced",
      "duration": "duration estimate",
      "provider": "suggested provider"
    }
  ],
  "skills": [
    {
      "category": "Skill Category",
      "skills": [
        {
          "name": "Skill name",
          "description": "Why this skill is important",
          "priority": "priority percentage (0-100)"
        }
      ]
    }
  ]
}

Focus on careers that match the student's interests, skills, work preferences, and goals. Be specific and realistic.
`;

export const generateCareerRecommendations = async (assessmentAnswers) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const prompt = careerPromptTemplate.replace("{answers}", JSON.stringify(assessmentAnswers, null, 2));
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("No JSON found in response");
    }
    
    const recommendations = JSON.parse(jsonMatch[0]);
    return recommendations;
    
  } catch (error) {
    console.error("Error generating career recommendations:", error);
    
    // Fallback recommendations
    return {
      careers: [
        {
          title: "Software Developer",
          description: "Design and develop software applications and systems",
          match: "85",
          salary: "$70,000 - $120,000",
          growth: "High growth (25% through 2031)",
          education: "Bachelor's degree",
          skills: ["Programming", "Problem-solving", "Analytical thinking"]
        },
        {
          title: "UX Designer",
          description: "Create user-friendly interfaces and experiences",
          match: "75",
          salary: "$60,000 - $100,000",
          growth: "High growth (23% through 2031)",
          education: "Bachelor's degree or portfolio",
          skills: ["Design", "User research", "Prototyping"]
        }
      ],
      courses: [
        {
          title: "Introduction to Computer Science",
          description: "Learn programming fundamentals and computer science concepts",
          level: "Beginner",
          duration: "3 months",
          provider: "Coursera"
        },
        {
          title: "UX Design Fundamentals",
          description: "Master the basics of user experience design",
          level: "Beginner",
          duration: "2 months",
          provider: "Udemy"
        }
      ],
      skills: [
        {
          category: "Technical Skills",
          skills: [
            {
              name: "Programming",
              description: "Essential for tech careers",
              priority: 90
            },
            {
              name: "Data Analysis",
              description: "Valuable across many industries",
              priority: 75
            }
          ]
        },
        {
          category: "Soft Skills",
          skills: [
            {
              name: "Communication",
              description: "Critical for all career paths",
              priority: 85
            },
            {
              name: "Problem-solving",
              description: "Highly valued by employers",
              priority: 80
            }
          ]
        }
      ]
    };
  }
};
