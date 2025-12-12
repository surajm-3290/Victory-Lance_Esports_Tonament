import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getGeminiChatResponse = async (history: {role: string, content: string}[], message: string) => {
  if (!apiKey) return "API Key not configured.";

  try {
    const chat = ai.chats.create({
      model: 'gemini-3-pro-preview',
      history: history.map(h => ({
        role: h.role === 'user' ? 'user' : 'model',
        parts: [{ text: h.content }]
      })),
      config: {
        systemInstruction: "You are VictoryAI, an expert esports assistant for the VictoryLane app. You help users with tournament rules, game strategies (Valorant, CS:GO, etc.), and app navigation. Be concise, gamer-friendly, and enthusiastic.",
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Connection interrupted. Tactical retreat! (Error connecting to AI)";
  }
};

export interface NewsItem {
  title: string;
  url: string;
  source: string;
}

export const getEsportsNews = async (): Promise<{ summary: string; links: NewsItem[] }> => {
  if (!apiKey) return { summary: "API Key missing.", links: [] };

  try {
    const model = 'gemini-2.5-flash';
    const prompt = "What are the top 3 most important esports news headlines today? Give a brief summary and the source links.";
    
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "No news available.";
    
    // Extract grounding chunks for links
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const links: NewsItem[] = chunks
      .map((chunk: any) => {
        if (chunk.web) {
          return {
            title: chunk.web.title || "Source",
            url: chunk.web.uri,
            source: new URL(chunk.web.uri).hostname
          };
        }
        return null;
      })
      .filter((item: any) => item !== null) as NewsItem[];

    // Deduplicate links by URL
    const uniqueLinks = Array.from(new Map(links.map(item => [item.url, item])).values());

    return { summary: text, links: uniqueLinks };
  } catch (error) {
    console.error("Gemini Search Error:", error);
    return { summary: "Unable to fetch live intelligence.", links: [] };
  }
};
