/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface KeywordData {
  keyword: string;
  monthlySearchVolume: {
    pc: number;
    mobile: number;
    total: number;
  };
  competition: string;
  seasonality: {
    month: string;
    volume: number;
  }[];
  relatedKeywords: string[];
}

export interface ShoppingTrend {
  category: string;
  topProducts: {
    name: string;
    price: number;
    reviewCount: number;
    purchaseCount: number;
  }[];
  priceDistribution: {
    range: string;
    count: number;
  }[];
}

export interface SentimentData {
  platform: string;
  positive: number;
  neutral: number;
  negative: number;
  topKeywords: string[];
  recentPosts: {
    title: string;
    snippet: string;
    date: string;
    url: string;
  }[];
}

export interface MarketData {
  keywordData: KeywordData;
  shoppingTrends: ShoppingTrend;
  sentiment: SentimentData;
}

export interface MarketReport {
  title: string;
  summary: string;
  swotAnalysis: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  targetAudience: {
    segment: string;
    description: string;
  }[];
  strategy: string[];
}
