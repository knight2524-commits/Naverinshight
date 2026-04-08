/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { MarketReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateMarketReport(keyword: string, contextData: any): Promise<MarketReport> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Analyze the market for the keyword: "${keyword}".
    Based on the following data context: ${JSON.stringify(contextData)}
    
    Provide a comprehensive market research report in Korean.
    The report should include:
    1. A professional title.
    2. A concise executive summary.
    3. A SWOT analysis (Strengths, Weaknesses, Opportunities, Threats).
    4. Target audience profiling.
    5. Strategic recommendations.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          summary: { type: Type.STRING },
          swotAnalysis: {
            type: Type.OBJECT,
            properties: {
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
              opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
              threats: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["strengths", "weaknesses", "opportunities", "threats"],
          },
          targetAudience: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                segment: { type: Type.STRING },
                description: { type: Type.STRING },
              },
              required: ["segment", "description"],
            },
          },
          strategy: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["title", "summary", "swotAnalysis", "targetAudience", "strategy"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
}

export async function analyzeSentiment(posts: string[]): Promise<any> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Analyze the sentiment of the following social media posts about a product/market:
    ${posts.join("\n---\n")}
    
    Provide:
    1. Percentage of Positive, Neutral, and Negative sentiment.
    2. Top 5 recurring keywords or themes.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          positive: { type: Type.NUMBER },
          neutral: { type: Type.NUMBER },
          negative: { type: Type.NUMBER },
          topKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["positive", "neutral", "negative", "topKeywords"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
}
