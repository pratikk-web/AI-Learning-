import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";

// Initialize the API
const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

const courseContentSchema = {
  type: "object",
  properties: {
    chapterContent: {
      description:
        "Reexplain chapter completely and strongly with simplified & properly detailed with context, providing code in Markdown format.",
      type: SchemaType.STRING,
    },
  },
  required: ["chapterContent"],
};

// Configure the model
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash", // Using gemini-2.5-flash for better availability and performance
  generationConfig: {
    responseMimeType: "application/json",
    responseSchema: courseContentSchema,
  },
});

// Rate limiting and request queue
class RequestQueue {
  constructor() {
    this.isProcessing = false;
    this.queue = [];
    this.lastRequestTime = 0;
    this.minDelayBetweenRequests = 1000; // 1 second minimum delay
  }

  async add(fn) {
    return new Promise((resolve, reject) => {
      this.queue.push({ fn, resolve, reject });
      this.process();
    });
  }

  async process() {
    if (this.isProcessing || this.queue.length === 0) return;

    this.isProcessing = true;
    const { fn, resolve, reject } = this.queue.shift();

    try {
      // Ensure minimum delay between requests
      const timeSinceLastRequest = Date.now() - this.lastRequestTime;
      if (timeSinceLastRequest < this.minDelayBetweenRequests) {
        await new Promise((r) =>
          setTimeout(r, this.minDelayBetweenRequests - timeSinceLastRequest)
        );
      }

      const result = await fn();
      this.lastRequestTime = Date.now();
      resolve(result);
    } catch (error) {
      reject(error);
    } finally {
      this.isProcessing = false;
      this.process(); // Process next item in queue
    }
  }
}

const requestQueue = new RequestQueue();

// Retry logic with exponential backoff
const retryWithBackoff = async (fn, maxRetries = 3) => {
  let lastError;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;

      // Check if it's a rate limit error (429)
      const isRateLimitError = error?.message?.includes("429");
      const isQuotaError =
        error?.message?.includes("quota") ||
        error?.message?.includes("Quota exceeded");

      if ((isRateLimitError || isQuotaError) && attempt < maxRetries) {
        // Extract retry delay from error if available
        let retryDelay = Math.pow(2, attempt - 1) * 2000; // Exponential backoff: 2s, 4s, 8s

        // Try to parse retry delay from error message
        const delayMatch = error?.message?.match(/Please retry in ([\d.]+)s/);
        if (delayMatch) {
          retryDelay = Math.ceil(parseFloat(delayMatch[1])) * 1000 + 1000; // Add 1s buffer
        }

        console.warn(
          `Rate limit hit (attempt ${attempt}/${maxRetries}). Retrying in ${retryDelay}ms...`
        );

        await new Promise((resolve) => setTimeout(resolve, retryDelay));
      } else {
        throw error;
      }
    }
  }

  throw lastError;
};

// Example usage
const regenerateChapterContents = async (
  courseData,
  courseChaptersTitles,
  currentChapter,
  prompt
) => {
  const cData = JSON.stringify(courseData);
  const cChapters = JSON.stringify(courseChaptersTitles);
  //   console.log(resData);
  const augmentation = `ReGenerate detailed content for the current chapter of a course based on the given context.
Course Details:
Course DATA: ${cData}
Course Chapters: ${cChapters}
Current Chapter Information:
Current Chapter Name: ${currentChapter?.title}
Current Chapter Description: ${currentChapter?.description}
Current Chapter Content: ${currentChapter?.chapterContent}
Instructions:

understand current Chapter Details & content 

Depth & Detail:

Provide an in-depth explanation of the chapter, covering all essential concepts.
Ensure clarity and completeness, making the content suitable for both beginners and advanced learners.
Markdown Formatting:

Use proper headings (#, ##, ###) to structure the content.
Include bullet points, numbered lists, and code blocks (if applicable) for better readability.
References & Additional Resources:

Include relevant links, references, and citations for further reading.
Provide examples, case studies, or real-world applications to enhance understanding.
Strong & Structured Explanation:

Break down complex topics into smaller, well-explained sections.
Where applicable, include diagrams, tables, and code snippets in markdown format.
Context Awareness:

Ensure the content aligns with the course’s overall theme and learning objectives.
The chapter should build upon previous chapters and provide a foundation for upcoming topics.
Additional Context: fouse on this given prompt of user , and understand what he/she want =>
${prompt}`;
//   console.log(augmentation);

  try {
    // Use request queue to manage rate limiting and retry logic
    const result = await requestQueue.add(() =>
      retryWithBackoff(async () => {
        const response = await model.generateContent(augmentation);
        return response.response.text();
      })
    );

    return result;
  } catch (error) {
    console.error("Error Generating chapter content:", error);

    // Provide user-friendly error messages
    if (
      error?.message?.includes("quota") ||
      error?.message?.includes("Quota exceeded")
    ) {
      const quotaError = new Error(
        "Daily quota exceeded. Please try again tomorrow or upgrade your API plan."
      );
      quotaError.isQuotaError = true;
      throw quotaError;
    }

    if (error?.message?.includes("429")) {
      const rateLimitError = new Error(
        "Too many requests. Please wait a moment and try again."
      );
      rateLimitError.isRateLimitError = true;
      throw rateLimitError;
    }

    throw error;
  }
};

export { regenerateChapterContents, courseContentSchema };
