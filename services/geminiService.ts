import { GoogleGenAI, Type } from "@google/genai";
import { SortOption, Subreddit } from "../types";

// Initialize the client
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY is not set in the environment");
  }
  return new GoogleGenAI({ apiKey });
};

export const fetchRankedSubreddits = async (
  topic: string,
  sortBy: SortOption
): Promise<Subreddit[]> => {
  const ai = getClient();

  // We use Gemini 2.5 Flash for speed and reasoning capabilities
  // It acts as a "Cached Aggregator" leveraging its training data to estimate stats
  // and rank them, simulating a backend database query.
  const model = "gemini-2.5-flash";

  const prompt = `
    List 12 real, popular subreddits related to the topic: "${topic}".
    Sort them strictly by ${sortBy}.
    Ensure the data is realistic based on your knowledge.
    For the URL, provide the full https://www.reddit.com/r/... link.
    Subscriber counts should be integers (approximate if needed).
    Active user counts should be integers (approximate if needed).
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "The subreddit name including r/ prefix (e.g., r/gaming)" },
              subscriberCount: { type: Type.NUMBER, description: "Total number of subscribers" },
              activeUserCount: { type: Type.NUMBER, description: "Number of currently active users" },
              description: { type: Type.STRING, description: "A short, punchy 1-sentence description" },
              category: { type: Type.STRING, description: "The specific niche category" },
              url: { type: Type.STRING, description: "Full URL to the subreddit" }
            },
            required: ["name", "subscriberCount", "activeUserCount", "description", "category", "url"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];

    const data = JSON.parse(text) as Subreddit[];
    return data;

  } catch (error) {
    console.error("Error fetching subreddits:", error);
    throw error;
  }
};