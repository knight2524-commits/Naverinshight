/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { KeywordData, ShoppingTrend, SentimentData } from "./types";

export const MOCK_KEYWORD_DATA: Record<string, KeywordData> = {
  "캠핑용품": {
    keyword: "캠핑용품",
    monthlySearchVolume: { pc: 15000, mobile: 85000, total: 100000 },
    competition: "High",
    seasonality: [
      { month: "1월", volume: 40000 },
      { month: "2월", volume: 45000 },
      { month: "3월", volume: 70000 },
      { month: "4월", volume: 90000 },
      { month: "5월", volume: 110000 },
      { month: "6월", volume: 105000 },
      { month: "7월", volume: 120000 },
      { month: "8월", volume: 115000 },
      { month: "9월", volume: 100000 },
      { month: "10월", volume: 95000 },
      { month: "11월", volume: 60000 },
      { month: "12월", volume: 50000 },
    ],
    relatedKeywords: ["캠핑의자", "캠핑테이블", "차박용품", "캠핑텐트", "감성캠핑"],
  }
};

export const MOCK_SHOPPING_TRENDS: ShoppingTrend = {
  category: "스포츠/레저 > 캠핑",
  topProducts: [
    { name: "경량 캠핑 의자", brand: "캠프마스터", price: 35000, reviewCount: 1250, purchaseCount: 5000, rating: 4.8, deliveryInfo: "무료배송" },
    { name: "접이식 캠핑 테이블", brand: "네이처하이크", price: 58000, reviewCount: 850, purchaseCount: 3200, rating: 4.6, deliveryInfo: "로켓배송" },
    { name: "감성 캠핑 랜턴", brand: "루미에르", price: 24000, reviewCount: 2100, purchaseCount: 8000, rating: 4.9, deliveryInfo: "무료배송" },
    { name: "4인용 오토 텐트", brand: "코베아", price: 185000, reviewCount: 450, purchaseCount: 1200, rating: 4.5, deliveryInfo: "무료배송" },
  ],
  priceDistribution: [
    { range: "1~3만원", count: 45 },
    { range: "3~5만원", count: 30 },
    { range: "5~10만원", count: 15 },
    { range: "10만원 이상", count: 10 },
  ],
  marketShare: [
    { name: "텐트", value: 40 },
    { name: "의자", value: 30 },
    { name: "테이블", value: 20 },
    { name: "기타", value: 10 },
  ]
};

export const MOCK_SENTIMENT: SentimentData = {
  platform: "Blog",
  positive: 72,
  neutral: 18,
  negative: 10,
  topKeywords: ["가성비", "디자인", "배송빠름", "튼튼함", "감성"],
  recentPosts: [
    { title: "초보 캠퍼를 위한 필수 캠핑용품 리스트", snippet: "처음 캠핑을 시작할 때 가장 고민되는 것이 바로 용품 선택이죠...", date: "2024-03-20", url: "#" },
    { title: "내돈내산 감성 캠핑용품 추천 베스트 5", snippet: "요즘 유행하는 감성 캠핑을 위해 제가 직접 구매해본 제품들입니다...", date: "2024-03-18", url: "#" },
  ]
};
