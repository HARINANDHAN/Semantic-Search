
import { GoogleGenAI, Type } from "@google/genai";
import { MatchResult, SearchResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeSemanticMatch = async (
  itemA: string,
  itemB: string
): Promise<MatchResult> => {
  const response = await ai.models.generateContent({
    model: 'gemini-flash-lite-latest',
    contents: `Analyze the semantic match between these two entities in a market context:
    Entity A: ${itemA}
    Entity B: ${itemB}
    
    Calculate a similarity score (0-100), explain the rationale, and identify specific alignment points and discrepancies.
    Also estimate a conceptual vector distance where 0 is identical and 1 is completely orthogonal.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          rationale: { type: Type.STRING },
          alignmentPoints: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          discrepancies: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          vectorDistanceEstimate: { type: Type.NUMBER }
        },
        required: ["score", "rationale", "alignmentPoints", "discrepancies", "vectorDistanceEstimate"]
      }
    }
  });

  try {
    const text = response.text || "{}";
    return JSON.parse(text.trim());
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Invalid response format from semantic engine.");
  }
};

export const simulate10kSearch = async (query: string): Promise<SearchResult[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-flash-lite-latest',
    contents: `The user is searching through a database of 10,000 market entities.
    Query: "${query}"
    
    Simulate the output of a Vector Search (Approximate Nearest Neighbor). 
    Return 4 diverse results that would be semantically close. 
    Make them sound like real products/services. Assign a similarity score between 0.85 and 0.99.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING },
            similarity: { type: Type.NUMBER },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["id", "title", "similarity", "tags"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text.trim());
  } catch (error) {
    return [];
  }
};
