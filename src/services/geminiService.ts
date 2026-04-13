/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { MarketReport, MarketData } from "../types";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("GEMINI_API_KEY is missing. Please set it in your environment variables and redeploy.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export async function fetchMarketData(keyword: string): Promise<MarketData> {
  const model = "gemini-3-flash-preview";
  const now = new Date();
  const currentDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  
  const prompt = `
    Generate realistic market research data for the keyword: "${keyword}" in South Korea as of ${currentDate}.
    CRITICAL: Do not predict future data. All data must be based on historical trends up to ${currentDate}.
    
    1. Keyword Data: Monthly search volume (PC/Mobile), competition level (High/Medium/Low), and search volume trends for the LAST 12 MONTHS ending in ${now.getMonth() + 1}월 ${now.getFullYear()}.
    2. Shopping Trends: Category name, top 8 representative products (name, brand, price in KRW, review count, purchase count, rating out of 5, delivery info), and price distribution as of ${currentDate}.
    3. Sentiment: Sentiment percentages, top 5 keywords, and 5 sample blog/cafe post snippets from the period leading up to ${currentDate}.
    
    Return the data in the specified JSON format.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          keywordData: {
            type: Type.OBJECT,
            properties: {
              keyword: { type: Type.STRING },
              monthlySearchVolume: {
                type: Type.OBJECT,
                properties: {
                  pc: { type: Type.NUMBER },
                  mobile: { type: Type.NUMBER },
                  total: { type: Type.NUMBER },
                },
                required: ["pc", "mobile", "total"],
              },
              competition: { type: Type.STRING },
              seasonality: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    month: { type: Type.STRING },
                    volume: { type: Type.NUMBER },
                  },
                  required: ["month", "volume"],
                },
              },
              relatedKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["keyword", "monthlySearchVolume", "competition", "seasonality", "relatedKeywords"],
          },
          shoppingTrends: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING },
              topProducts: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    brand: { type: Type.STRING },
                    price: { type: Type.NUMBER },
                    reviewCount: { type: Type.NUMBER },
                    purchaseCount: { type: Type.NUMBER },
                    rating: { type: Type.NUMBER },
                    deliveryInfo: { type: Type.STRING },
                  },
                  required: ["name", "brand", "price", "reviewCount", "purchaseCount", "rating", "deliveryInfo"],
                },
              },
              priceDistribution: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    range: { type: Type.STRING },
                    count: { type: Type.NUMBER },
                  },
                  required: ["range", "count"],
                },
              },
              marketShare: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    value: { type: Type.NUMBER },
                  },
                  required: ["name", "value"],
                },
              },
            },
            required: ["category", "topProducts", "priceDistribution", "marketShare"],
          },
          sentiment: {
            type: Type.OBJECT,
            properties: {
              platform: { type: Type.STRING },
              positive: { type: Type.NUMBER },
              neutral: { type: Type.NUMBER },
              negative: { type: Type.NUMBER },
              topKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
              recentPosts: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    snippet: { type: Type.STRING },
                    date: { type: Type.STRING },
                    url: { type: Type.STRING },
                  },
                  required: ["title", "snippet", "date", "url"],
                },
              },
            },
            required: ["platform", "positive", "neutral", "negative", "topKeywords", "recentPosts"],
          },
        },
        required: ["keywordData", "shoppingTrends", "sentiment"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
}

export async function generateMarketReport(keyword: string, contextData: any): Promise<MarketReport> {
  const model = "gemini-3-flash-preview";
  const now = new Date();
  const currentDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  
  const prompt = `
    Analyze the market for the keyword: "${keyword}" as of ${currentDate}.
    Based on the following data context: ${JSON.stringify(contextData)}
    
    Provide a comprehensive market research report in Korean reflecting the market status UP TO ${currentDate}.
    CRITICAL: Do not include future predictions or forecasts beyond ${currentDate}. Focus on the current and historical situation.
    The report should include:
    1. A professional title.
    2. A concise executive summary.
    3. A SWOT analysis (Strengths, Weaknesses, Opportunities, Threats).
    4. Target audience profiling.
    5. Strategic recommendations based on current data.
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
