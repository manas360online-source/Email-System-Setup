
import { GoogleGenAI } from "@google/genai";

export const generateEmailContent = async (
  templateName: string,
  tone: string,
  keyPoints: string
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    You are an expert email marketing copywriter.
    Write a clean, professional, and HTML-formatted email body for a template named "${templateName}".
    
    Tone: ${tone}
    Key Points to cover: ${keyPoints}
    
    Output ONLY the HTML body content (no <html>, <head>, or <body> tags, just the inner content like <div>, <p>, <h1>, <a href="#">).
    Use inline CSS for basic styling suitable for email clients.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "<p>Could not generate content.</p>";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const analyzeSpamRisk = async (
  subject: string,
  content: string
): Promise<{ score: number; suggestions: string[] }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    As an expert email deliverability consultant, analyze the following email for spam risk.
    
    Subject: ${subject}
    Content: ${content}
    
    Provide a score from 0 to 10 (where 10 is perfectly optimized and 0 is high spam risk).
    Provide exactly 3 actionable suggestions to improve the deliverability score.
    
    Return the response in this JSON format:
    {
      "score": number,
      "suggestions": [string, string, string]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });
    
    const result = JSON.parse(response.text || '{"score": 5, "suggestions": ["Error analyzing content"]}');
    return result;
  } catch (error) {
    console.error("Gemini Spam Analysis Error:", error);
    return { score: 5, suggestions: ["Could not connect to analysis engine."] };
  }
};
