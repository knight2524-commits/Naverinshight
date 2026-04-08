/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Sparkles, 
  FileText, 
  Download, 
  Share2, 
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Target,
  TrendingUp
} from "lucide-react";
import { generateMarketReport } from "../services/geminiService";
import { MarketReport } from "../types";
import { MOCK_KEYWORD_DATA, MOCK_SHOPPING_TRENDS, MOCK_SENTIMENT } from "../mockData";

export default function MarketReportView({ keyword }: { keyword: string }) {
  const [report, setReport] = useState<MarketReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const context = {
        keywordData: MOCK_KEYWORD_DATA[keyword] || MOCK_KEYWORD_DATA["캠핑용품"],
        shoppingTrends: MOCK_SHOPPING_TRENDS,
        sentiment: MOCK_SENTIMENT
      };
      const result = await generateMarketReport(keyword, context);
      setReport(result);
    } catch (error) {
      console.error("Report generation failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {!report && !isLoading ? (
        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <div className="p-12 flex flex-col items-center text-center space-y-6">
            <div className="w-20 h-20 bg-[#03C75A]/10 rounded-full flex items-center justify-center">
              <Sparkles className="w-10 h-10 text-[#03C75A]" />
            </div>
            <div className="space-y-2 max-w-md">
              <h3 className="text-2xl font-bold">AI 시장 분석 리포트 생성</h3>
              <p className="text-gray-500">
                네이버의 검색, 쇼핑, 커뮤니티 데이터를 종합 분석하여 
                Gemini AI가 전략적인 시장 조사 리포트를 작성합니다.
              </p>
            </div>
            <Button 
              onClick={handleGenerate}
              className="bg-[#03C75A] hover:bg-[#02b350] text-white px-8 py-6 rounded-xl text-lg font-bold shadow-lg shadow-[#03C75A]/20"
            >
              리포트 생성하기
            </Button>
          </div>
        </Card>
      ) : isLoading ? (
        <div className="space-y-6">
          <Card className="border-none shadow-sm p-8">
            <div className="flex items-center gap-4 mb-8">
              <Skeleton className="w-12 h-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-3 w-[150px]" />
              </div>
            </div>
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <div className="grid grid-cols-2 gap-4 mt-8">
                <Skeleton className="h-32 w-full rounded-xl" />
                <Skeleton className="h-32 w-full rounded-xl" />
              </div>
            </div>
          </Card>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Report Header */}
          <div className="flex justify-between items-end">
            <div className="space-y-2">
              <Badge className="bg-[#03C75A] text-white border-none">AI Generated Report</Badge>
              <h2 className="text-3xl font-bold">{report?.title}</h2>
              <p className="text-gray-500">분석 키워드: <span className="font-bold text-[#1A1A1A]">{keyword}</span> | 생성일: 2024.04.08</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="rounded-lg gap-2">
                <Download className="w-4 h-4" /> PDF 저장
              </Button>
              <Button variant="outline" className="rounded-lg gap-2">
                <Share2 className="w-4 h-4" /> 공유하기
              </Button>
            </div>
          </div>

          {/* Executive Summary */}
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#03C75A]" /> 요약 (Executive Summary)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed text-lg">
                {report?.summary}
              </p>
            </CardContent>
          </Card>

          {/* SWOT Analysis */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-none shadow-sm bg-green-50/50">
              <CardHeader>
                <CardTitle className="text-lg font-bold flex items-center gap-2 text-green-700">
                  <CheckCircle2 className="w-5 h-5" /> 강점 (Strengths)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {report?.swotAnalysis.strengths.map((s, i) => (
                    <li key={i} className="text-sm text-green-800 flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-red-50/50">
              <CardHeader>
                <CardTitle className="text-lg font-bold flex items-center gap-2 text-red-700">
                  <AlertCircle className="w-5 h-5" /> 약점 (Weaknesses)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {report?.swotAnalysis.weaknesses.map((w, i) => (
                    <li key={i} className="text-sm text-red-800 flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                      {w}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-blue-50/50">
              <CardHeader>
                <CardTitle className="text-lg font-bold flex items-center gap-2 text-blue-700">
                  <TrendingUp className="w-5 h-5" /> 기회 (Opportunities)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {report?.swotAnalysis.opportunities.map((o, i) => (
                    <li key={i} className="text-sm text-blue-800 flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                      {o}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-orange-50/50">
              <CardHeader>
                <CardTitle className="text-lg font-bold flex items-center gap-2 text-orange-700">
                  <AlertCircle className="w-5 h-5" /> 위협 (Threats)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {report?.swotAnalysis.threats.map((t, i) => (
                    <li key={i} className="text-sm text-orange-800 flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Target Audience */}
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Target className="w-5 h-5 text-[#03C75A]" /> 타겟 오디언스 분석
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {report?.targetAudience.map((audience, i) => (
                  <div key={i} className="p-4 bg-gray-50 rounded-xl space-y-2">
                    <h4 className="font-bold text-[#03C75A]">{audience.segment}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{audience.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Strategy */}
          <Card className="border-none shadow-sm bg-[#1A1A1A] text-white">
            <CardHeader>
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-yellow-400" /> 전략적 제언
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {report?.strategy.map((s, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                    <div className="w-8 h-8 rounded-full bg-[#03C75A] flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {i + 1}
                    </div>
                    <p className="text-gray-300 leading-relaxed">{s}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
