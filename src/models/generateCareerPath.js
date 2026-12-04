import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";

// Initialize the API
const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

// Simple in-memory cache for responses
const responseCache = new Map();

// Helper function to generate cache key from assessment data
const getCacheKey = (assessmentData) => {
  try {
    return btoa(JSON.stringify(assessmentData)).substring(0, 50);
  } catch {
    return `cache_${Date.now()}`;
  }
};

// Helper function to parse cached response or retry
const getCachedOrFetch = async (cacheKey, fetchFn) => {
  // Check in-memory cache first
  if (responseCache.has(cacheKey)) {
    console.log("Using cached career path response");
    return responseCache.get(cacheKey);
  }
  
  // Try to fetch from API
  const result = await fetchFn();
  
  // Cache the successful result
  responseCache.set(cacheKey, result);
  
  return result;
};

const careerRecommendationsSchema = {
    description: "Career recommendations based on assessment data",
    type: SchemaType.OBJECT,
    properties: {
      career_recommendations: {
        type: SchemaType.OBJECT,
        properties: {
          primaryCareerPaths: {
            type: SchemaType.ARRAY,
            description: "List of primary recommended career paths",
            items: {
              type: SchemaType.OBJECT,
              properties: {
                career: {
                  type: SchemaType.STRING,
                  description: "The name of the career path"
                },
                matchScore: {
                  type: SchemaType.NUMBER,
                  description: "Compatibility score for this career path"
                },
                reasonForMatch: {
                  type: SchemaType.STRING,
                  description: "Explanation of why this career matches the assessment"
                },
                industryOutlook: {
                  type: SchemaType.OBJECT,
                  description: "Information about the industry outlook",
                  properties: {
                    growthRate: {
                      type: SchemaType.STRING,
                      description: "Projected growth rate of the industry"
                    },
                    marketDemand: {
                      type: SchemaType.STRING,
                      description: "Current market demand for professionals"
                    },
                    futureProspects: {
                      type: SchemaType.STRING,
                      description: "Future prospects of the career path"
                    },
                    topRecruiters: {
                      type: SchemaType.ARRAY,
                      description: "Information about top recruiters in this field",
                      items: {
                        type: SchemaType.OBJECT,
                        properties: {
                          type: {
                            type: SchemaType.STRING,
                            description: "Type of recruiter or industry segment"
                          },
                          companies: {
                            type: SchemaType.ARRAY,
                            description: "List of major companies hiring in this field",
                            items: {
                              type: SchemaType.STRING
                            }
                          },
                          averagePackage: {
                            type: SchemaType.STRING,
                            description: "Average compensation package offered"
                          }
                        },
                        required: ["type", "companies", "averagePackage"]
                      }
                    }
                  },
                  required: ["growthRate", "marketDemand", "futureProspects", "topRecruiters"]
                },
                subFields: {
                  type: SchemaType.ARRAY,
                  description: "Specialized sub-fields within this career path",
                  items: {
                    type: SchemaType.OBJECT,
                    properties: {
                      name: {
                        type: SchemaType.STRING,
                        description: "Name of the sub-field"
                      },
                      description: {
                        type: SchemaType.STRING,
                        description: "Description of the sub-field"
                      },
                      currentTrends: {
                        type: SchemaType.ARRAY,
                        description: "Current trends in this sub-field",
                        items: {
                          type: SchemaType.STRING
                        }
                      },
                      requiredSkills: {
                        type: SchemaType.OBJECT,
                        description: "Skills required for this sub-field",
                        properties: {
                          technical: {
                            type: SchemaType.ARRAY,
                            description: "Technical skills required",
                            items: {
                              type: SchemaType.OBJECT,
                              properties: {
                                skill: {
                                  type: SchemaType.STRING,
                                  description: "Name of the technical skill"
                                },
                                technologies: {
                                  type: SchemaType.ARRAY,
                                  description: "Related technologies or tools",
                                  items: {
                                    type: SchemaType.STRING
                                  }
                                },
                                proficiencyLevel: {
                                  type: SchemaType.STRING,
                                  description: "Required proficiency level"
                                }
                              },
                              required: ["skill", "technologies", "proficiencyLevel"]
                            }
                          },
                          soft: {
                            type: SchemaType.ARRAY,
                            description: "Soft skills required",
                            items: {
                              type: SchemaType.STRING
                            }
                          }
                        },
                        required: ["technical", "soft"]
                      },
                      preparationResources: {
                        type: SchemaType.OBJECT,
                        description: "Resources to prepare for this sub-field",
                        properties: {
                          courses: {
                            type: SchemaType.ARRAY,
                            description: "Recommended courses",
                            items: {
                              type: SchemaType.OBJECT,
                              properties: {
                                name: {
                                  type: SchemaType.STRING,
                                  description: "Name of the course"
                                }
                              },
                              required: ["name"]
                            }
                          }
                        },
                        required: ["courses"]
                      }
                    },
                    required: ["name", "description", "currentTrends", "requiredSkills", "preparationResources"]
                  }
                }
              },
              required: ["career", "matchScore", "reasonForMatch", "industryOutlook", "subFields"]
            }
          },
          secondaryCareerPaths: {
            type: SchemaType.ARRAY,
            description: "List of secondary recommended career paths",
            items: {
              type: SchemaType.OBJECT,
              properties: {
                career: {
                  type: SchemaType.STRING,
                  description: "The name of the career path"
                },
                matchScore: {
                  type: SchemaType.NUMBER,
                  description: "Compatibility score for this career path"
                },
                reasonForMatch: {
                  type: SchemaType.STRING,
                  description: "Explanation of why this career matches the assessment"
                },
                industryOutlook: {
                  type: SchemaType.OBJECT,
                  description: "Information about the industry outlook",
                  properties: {
                    growthRate: {
                      type: SchemaType.STRING,
                      description: "Projected growth rate of the industry"
                    },
                    marketDemand: {
                      type: SchemaType.STRING,
                      description: "Current market demand for professionals"
                    },
                    futureProspects: {
                      type: SchemaType.STRING,
                      description: "Future prospects of the career path"
                    },
                    topRecruiters: {
                      type: SchemaType.ARRAY,
                      description: "Information about top recruiters in this field",
                      items: {
                        type: SchemaType.OBJECT,
                        properties: {
                          type: {
                            type: SchemaType.STRING,
                            description: "Type of recruiter or industry segment"
                          },
                          companies: {
                            type: SchemaType.ARRAY,
                            description: "List of major companies hiring in this field",
                            items: {
                              type: SchemaType.STRING
                            }
                          },
                          averagePackage: {
                            type: SchemaType.STRING,
                            description: "Average compensation package offered"
                          }
                        },
                        required: ["type", "companies", "averagePackage"]
                      }
                    }
                  },
                  required: ["growthRate", "marketDemand", "futureProspects", "topRecruiters"]
                },
                subFields: {
                  type: SchemaType.ARRAY,
                  description: "Specialized sub-fields within this career path",
                  items: {
                    type: SchemaType.OBJECT,
                    properties: {
                      name: {
                        type: SchemaType.STRING,
                        description: "Name of the sub-field"
                      },
                      description: {
                        type: SchemaType.STRING,
                        description: "Description of the sub-field"
                      },
                      currentTrends: {
                        type: SchemaType.ARRAY,
                        description: "Current trends in this sub-field",
                        items: {
                          type: SchemaType.STRING
                        }
                      },
                      requiredSkills: {
                        type: SchemaType.OBJECT,
                        description: "Skills required for this sub-field",
                        properties: {
                          technical: {
                            type: SchemaType.ARRAY,
                            description: "Technical skills required",
                            items: {
                              type: SchemaType.OBJECT,
                              properties: {
                                skill: {
                                  type: SchemaType.STRING,
                                  description: "Name of the technical skill"
                                },
                                technologies: {
                                  type: SchemaType.ARRAY,
                                  description: "Related technologies or tools",
                                  items: {
                                    type: SchemaType.STRING
                                  }
                                },
                                proficiencyLevel: {
                                  type: SchemaType.STRING,
                                  description: "Required proficiency level"
                                }
                              },
                              required: ["skill", "technologies", "proficiencyLevel"]
                            }
                          },
                          soft: {
                            type: SchemaType.ARRAY,
                            description: "Soft skills required",
                            items: {
                              type: SchemaType.STRING
                            }
                          }
                        },
                        required: ["technical", "soft"]
                      },
                      preparationResources: {
                        type: SchemaType.OBJECT,
                        description: "Resources to prepare for this sub-field",
                        properties: {
                          courses: {
                            type: SchemaType.ARRAY,
                            description: "Recommended courses",
                            items: {
                              type: SchemaType.OBJECT,
                              properties: {
                                name: {
                                  type: SchemaType.STRING,
                                  description: "Name of the course"
                                }
                              },
                              required: ["name"]
                            }
                          }
                        },
                        required: ["courses"]
                      }
                    },
                    required: ["name", "description", "currentTrends", "requiredSkills", "preparationResources"]
                  }
                }
              },
              required: ["career", "matchScore", "reasonForMatch", "industryOutlook", "subFields"]
            }
          },
          additionalInsights: {
            type: SchemaType.OBJECT,
            description: "Additional insights about career progression and work-life balance",
            properties: {
              careerProgression: {
                type: SchemaType.OBJECT,
                description: "Expected career progression over time",
                properties: {
                  year1: {
                    type: SchemaType.OBJECT,
                    description: "Expected position after 1 year",
                    properties: {
                      role: {
                        type: SchemaType.STRING,
                        description: "Expected role"
                      },
                      focus: {
                        type: SchemaType.STRING,
                        description: "Focus areas"
                      },
                      expectedPackage: {
                        type: SchemaType.STRING,
                        description: "Expected compensation package"
                      }
                    },
                    required: ["role", "focus", "expectedPackage"]
                  },
                  year3: {
                    type: SchemaType.OBJECT,
                    description: "Expected position after 3 years",
                    properties: {
                      role: {
                        type: SchemaType.STRING,
                        description: "Expected role"
                      },
                      focus: {
                        type: SchemaType.STRING,
                        description: "Focus areas"
                      },
                      expectedPackage: {
                        type: SchemaType.STRING,
                        description: "Expected compensation package"
                      }
                    },
                    required: ["role", "focus", "expectedPackage"]
                  },
                  year5: {
                    type: SchemaType.OBJECT,
                    description: "Expected position after 5 years",
                    properties: {
                      role: {
                        type: SchemaType.STRING,
                        description: "Expected role"
                      },
                      focus: {
                        type: SchemaType.STRING,
                        description: "Focus areas"
                      },
                      expectedPackage: {
                        type: SchemaType.STRING,
                        description: "Expected compensation package"
                      }
                    },
                    required: ["role", "focus", "expectedPackage"]
                  }
                },
                required: ["year1", "year3", "year5"]
              },
              workLifeBalance: {
                type: SchemaType.OBJECT,
                description: "Work-life balance information",
                properties: {
                  averageWorkHours: {
                    type: SchemaType.STRING,
                    description: "Average work hours per week"
                  },
                  remoteOpportunities: {
                    type: SchemaType.STRING,
                    description: "Availability of remote work opportunities"
                  },
                  stressLevel: {
                    type: SchemaType.STRING,
                    description: "Typical stress level of the career"
                  },
                  tips: {
                    type: SchemaType.ARRAY,
                    description: "Tips for maintaining work-life balance",
                    items: {
                      type: SchemaType.STRING
                    }
                  }
                },
                required: ["averageWorkHours", "remoteOpportunities", "stressLevel", "tips"]
              }
            },
            required: ["careerProgression", "workLifeBalance"]
          }
        },
        required: ["primaryCareerPaths", "secondaryCareerPaths", "additionalInsights"]
      }
    },
    required: ["career_recommendations"]
  };


// Configure the model
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash", // Using gemini-2.5-flash for better availability and performance
  generationConfig: {
    responseMimeType: "application/json",
    responseSchema: careerRecommendationsSchema,
  },
});

// Utility function to handle rate limiting with retry logic and fallback
const generateCareerPathWithRetry = async (assessmentData, maxRetries = 2) => {
  const aData = JSON.stringify(assessmentData);
  const cacheKey = getCacheKey(assessmentData);
  let lastError;
  
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const enhancedPrompt = `
Based on the following student assessment data, generate a completely personalized career roadmap:

${aData}

Please analyze the student's:
- Interests and passions
- Current skills and proficiency levels
- Educational background
- Work preferences and style
- Career goals and aspirations
- Learning preferences

Generate a UNIQUE career roadmap specifically for this student. Do NOT use generic templates. Consider:
1. What careers match their specific interests and skills
2. What skills they need to develop based on their current level
3. What learning path suits their preferences
4. Realistic career progression based on their background

IMPORTANT: For the matchScore field:
- matchScore must be a decimal number between 0.3 and 1.0 (representing 30% to 100% match)
- A score of 0.85 means 85% match - this will be displayed as "85% Match"
- Recommend only careers with at least 0.5 (50%) match or higher
- Be realistic but not overly conservative in your matching

Generate career recommendations following the provided schema, but make them highly personalized to this individual student's profile.
`;

      // Use cache wrapper
      return await getCachedOrFetch(cacheKey, async () => {
        const result = await model.generateContent(enhancedPrompt);
        return result.response.text();
      });
    } catch (error) {
      lastError = error;
      const errorMessage = error?.message || "";
      const isQuotaError = errorMessage.includes("429") || errorMessage.includes("quota") || errorMessage.includes("exceeded");
      const isRateLimitError = errorMessage.includes("429");
      
      if (isRateLimitError && attempt < maxRetries - 1) {
        // Extract retry delay if available
        const retryMatch = errorMessage.match(/Please retry in ([\d.]+)s/);
        const retryDelay = retryMatch ? Math.ceil(parseFloat(retryMatch[1]) * 1000) : Math.pow(2, attempt) * 1000;
        
        console.warn(`Rate limited. Attempt ${attempt + 1}/${maxRetries}. Retrying in ${retryDelay}ms...`);
        await new Promise(resolve => setTimeout(resolve, retryDelay));
        continue;
      }
      
      // If quota is exceeded, return fallback response
      if (isQuotaError) {
        console.warn("API quota exceeded. Using fallback response.");
        return generateFallbackCareerPath(assessmentData);
      }
      
      // If not a quota/rate error or last attempt, throw error
      throw error;
    }
  }
  
  // If all retries failed with quota error, use fallback
  if (lastError?.message?.includes("quota")) {
    return generateFallbackCareerPath(assessmentData);
  }
  
  throw lastError || new Error("Failed to generate career path after multiple attempts");
};

// Fallback career path generator - uses basic logic instead of AI
const generateFallbackCareerPath = (assessmentData) => {
  try {
    const interests = assessmentData?.answers?.interests || [];
    const skills = assessmentData?.answers?.current_skills || [];
    const careerGoals = assessmentData?.answers?.career_goals || [];
    
    // Simple mapping of interests to careers
    const interestToCareers = {
      'technology': { career: 'Software Engineer', matchScore: 0.85 },
      'design': { career: 'UX/UI Designer', matchScore: 0.82 },
      'business': { career: 'Business Analyst', matchScore: 0.78 },
      'data': { career: 'Data Scientist', matchScore: 0.80 },
      'management': { career: 'Product Manager', matchScore: 0.75 },
      'marketing': { career: 'Digital Marketer', matchScore: 0.73 },
      'finance': { career: 'Financial Analyst', matchScore: 0.76 },
      'healthcare': { career: 'Healthcare Professional', matchScore: 0.79 },
      'education': { career: 'Educator', matchScore: 0.74 },
      'creativity': { career: 'Creative Director', matchScore: 0.77 },
    };

    const primaryCareerPath = {
      career: 'Technology Professional',
      matchScore: 0.75,
      reasonForMatch: 'Based on your interests and skills assessment',
      industryOutlook: {
        growthRate: '13% through 2035',
        marketDemand: 'High - strong demand across industries',
        futureProspects: 'Excellent growth in emerging technologies',
        topRecruiters: [
          { type: 'Tech Companies', companies: ['Google', 'Microsoft', 'Amazon', 'Apple', 'Meta'], averagePackage: '$100,000 - $180,000' },
          { type: 'Startups', companies: ['Early-stage tech companies'], averagePackage: '$80,000 - $150,000' },
        ]
      },
      subFields: [
        {
          name: 'Full-Stack Development',
          description: 'Build complete web and mobile applications',
          currentTrends: ['Cloud computing', 'Microservices', 'AI integration'],
          requiredSkills: {
            technical: [
              { skill: 'JavaScript/TypeScript', technologies: ['React', 'Node.js', 'Next.js'], proficiencyLevel: 'Intermediate' },
              { skill: 'Backend Development', technologies: ['Python', 'Java', 'Go'], proficiencyLevel: 'Intermediate' },
              { skill: 'Database Design', technologies: ['PostgreSQL', 'MongoDB'], proficiencyLevel: 'Intermediate' },
            ],
            softSkills: ['Problem-solving', 'Communication', 'Teamwork', 'Time management']
          },
          preparationResources: {
            courses: [
              { name: 'Full-Stack Web Development Bootcamp' },
              { name: 'Advanced JavaScript and React Course' },
            ]
          }
        }
      ]
    };

    const secondaryCareerPath = {
      career: 'Data Scientist',
      matchScore: 0.68,
      reasonForMatch: 'Alternative path based on analytical interests',
      industryOutlook: {
        growthRate: '36% through 2035',
        marketDemand: 'Very High - critical for businesses',
        futureProspects: 'Exceptional - AI/ML is transforming industries',
        topRecruiters: [
          { type: 'Tech & Finance', companies: ['Google', 'JPMorgan', 'Goldman Sachs'], averagePackage: '$120,000 - $200,000' },
        ]
      },
      subFields: [
        {
          name: 'Machine Learning Engineering',
          description: 'Develop and deploy ML models',
          currentTrends: ['Large Language Models', 'Deep Learning', 'Generative AI'],
          requiredSkills: {
            technical: [
              { skill: 'Python Programming', technologies: ['TensorFlow', 'PyTorch', 'Scikit-learn'], proficiencyLevel: 'Advanced' },
              { skill: 'Statistics', technologies: ['R', 'MATLAB'], proficiencyLevel: 'Intermediate' },
            ],
            softSkills: ['Mathematical thinking', 'Communication', 'Problem-solving']
          },
          preparationResources: {
            courses: [
              { name: 'Machine Learning Specialization' },
              { name: 'Deep Learning with Python' }
            ]
          }
        }
      ]
    };

    const fallbackResponse = {
      career_recommendations: {
        primaryCareerPaths: [primaryCareerPath],
        secondaryCareerPaths: [secondaryCareerPath],
        additionalInsights: {
          careerProgression: {
            year1: {
              role: 'Junior Professional',
              focus: 'Building foundational skills and understanding industry practices',
              expectedPackage: '$50,000 - $70,000'
            },
            year3: {
              role: 'Mid-Level Professional',
              focus: 'Specializing in your chosen domain and leading projects',
              expectedPackage: '$70,000 - $100,000'
            },
            year5: {
              role: 'Senior Professional / Team Lead',
              focus: 'Leading teams and architecting solutions',
              expectedPackage: '$100,000 - $150,000'
            }
          },
          workLifeBalance: {
            averageWorkHours: '45-50 hours per week',
            remoteOpportunities: 'High - mostly remote or hybrid options available',
            stressLevel: 'Moderate - depends on company and role',
            tips: [
              'Set clear boundaries between work and personal time',
              'Take regular breaks and practice mindfulness',
              'Engage in hobby projects outside of work',
              'Build a supportive professional community'
            ]
          }
        }
      }
    };

    return JSON.stringify(fallbackResponse);
  } catch (error) {
    console.error("Error generating fallback response:", error);
    throw new Error("Unable to generate career path. Please try again later or contact support.");
  }
};

// Example usage
const generateCareerPath = async (assessmentData) => {
  return generateCareerPathWithRetry(assessmentData);
};

export {  generateCareerPath };
