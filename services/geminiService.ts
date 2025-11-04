
import { GoogleGenAI, Type } from "@google/genai";
import type { Challenge, Briefing } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export async function generateDismissalChallenge(): Promise<Challenge> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Generate a simple, one-sentence trivia question or riddle that can be answered in one or two words. The goal is to wake someone up. The answer should be a single word if possible.",
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          question: {
            type: Type.STRING,
            description: "The trivia question or riddle.",
          },
          answer: {
            type: Type.STRING,
            description: "The answer to the question, in lowercase.",
          },
        },
        required: ["question", "answer"],
      },
    },
  });

  const jsonString = response.text;
  const parsed = JSON.parse(jsonString);
  return {
    ...parsed,
    answer: parsed.answer.toLowerCase()
  };
}

export async function generateMorningBriefing(): Promise<Briefing> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Generate a short and cheerful morning briefing for today.
    - Create a brief, one-sentence weather forecast for a major global city (e.g., London, Tokyo, New York).
    - Find one recent, positive, and interesting news headline (SFW).
    - Provide an inspiring and concise motivational quote.
    Keep each item to a single sentence.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          weather: {
            type: Type.STRING,
            description: "A very brief weather forecast for a major city.",
          },
          news: {
            type: Type.STRING,
            description: "A single positive news headline.",
          },
          quote: {
            type: Type.STRING,
            description: "An inspiring motivational quote.",
          },
        },
        required: ["weather", "news", "quote"],
      },
    },
  });
  
  const jsonString = response.text;
  return JSON.parse(jsonString);
}
