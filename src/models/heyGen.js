// HeyGen API integration for text-to-video generation

const HEYGEN_API_URL = "https://api.heygen.com/v1";

export const generateCareerVideo = async (careerData) => {
  try {
    const response = await fetch(`${HEYGEN_API_URL}/video/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Api-Key": process.env.NEXT_PUBLIC_HEYGEN_API_KEY,
      },
      body: JSON.stringify({
        video_inputs: [
          {
            character: {
              type: "avatar",
              avatar_id: "your-avatar-id", // You'll need to configure this
              voice: {
                type: "text",
                voice_id: "your-voice-id", // You'll need to configure this
                input_text: generateVideoScript(careerData),
                speed: 1.0,
                emotion: "friendly"
              }
            },
            background: {
              type: "color",
              value: "#7C3AED"
            }
          }
        ],
        test: false, // Set to true for testing, false for production
        enhance: true
      }),
    });

    if (!response.ok) {
      throw new Error(`HeyGen API error: ${response.statusText}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error generating video with HeyGen:", error);
    throw error;
  }
};

export const getVideoStatus = async (videoId) => {
  try {
    const response = await fetch(`${HEYGEN_API_URL}/video/status/${videoId}`, {
      method: "GET",
      headers: {
        "X-Api-Key": process.env.NEXT_PUBLIC_HEYGEN_API_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(`HeyGen API error: ${response.statusText}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error checking video status:", error);
    throw error;
  }
};

const generateVideoScript = (careerData) => {
  return `
    Hello! I'm excited to tell you about a career as a ${careerData.title}.
    
    ${careerData.description}
    
    This career path offers a salary range of ${careerData.salary}, with ${careerData.growth.toLowerCase()}.
    To succeed in this field, you'll typically need ${careerData.education.toLowerCase()}.
    
    The key skills you'll develop include: ${careerData.skills.join(", ")}.
    
    Based on your assessment, this career matches your interests and abilities by ${careerData.match}%.
    
    Would you like to learn more about how to get started in this exciting career path?
  `;
};

export const generateSkillVideo = async (skillData) => {
  try {
    const response = await fetch(`${HEYGEN_API_URL}/video/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Api-Key": process.env.NEXT_PUBLIC_HEYGEN_API_KEY,
      },
      body: JSON.stringify({
        video_inputs: [
          {
            character: {
              type: "avatar",
              avatar_id: "your-avatar-id",
              voice: {
                type: "text",
                voice_id: "your-voice-id",
                input_text: generateSkillScript(skillData),
                speed: 1.0,
                emotion: "educational"
              }
            },
            background: {
              type: "color",
              value: "#059669"
            }
          }
        ],
        test: false,
        enhance: true
      }),
    });

    if (!response.ok) {
      throw new Error(`HeyGen API error: ${response.statusText}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error generating skill video with HeyGen:", error);
    throw error;
  }
};

const generateSkillScript = (skillData) => {
  return `
    Let's talk about ${skillData.name} - a crucial skill for your career development.
    
    ${skillData.description}
    
    This skill has a priority level of ${skillData.priority}% based on your career goals and assessment results.
    
    Developing this skill will help you stand out in the job market and open up more opportunities.
    
    Here are some ways to improve this skill:
    - Take online courses and tutorials
    - Practice through real-world projects
    - Seek mentorship from professionals
    - Join communities and forums
    
    Remember, mastering ${skillData.name} takes time and consistent practice, but the investment in your professional development will pay off significantly!
  `;
};

// Mock implementation for development (when HeyGen API is not available)
export const mockGenerateVideo = async (data) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  return {
    video_id: `mock_${Date.now()}`,
    status: "processing",
    message: "Video generation started (mock mode)"
  };
};

export const mockGetVideoStatus = async (videoId) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    video_id: videoId,
    status: "completed",
    video_url: "https://example.com/mock-video.mp4",
    thumbnail_url: "https://example.com/mock-thumbnail.jpg",
    duration: 45
  };
};
