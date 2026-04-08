/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, ThumbsUp, ThumbsDown, Minus, ExternalLink } from "lucide-react";
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip 
} from "recharts";
import { MOCK_SENTIMENT } from "../mockData";

const SENTIMENT_COLORS = ['#03C75A', '#9CA3AF', '#EF4444'];

export default function SentimentAnalysis({ keyword }: { keyword: string }) {
  const data = MOCK_SENTIMENT;
  const chartData = [
    { name: '긍정', value: data.positive },
    { name: '중립', value: data.neutral },
    { name: '부정', value: data.negative },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold">감성 분포</CardTitle>
          </CardHeader>
          <CardContent className="h-[250px] flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={SENTIMENT_COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 flex gap-6">
              <div className="flex items-center gap-2">
                <ThumbsUp className="w-4 h-4 text-[#03C75A]" />
                <span className="text-sm font-bold">{data.positive}%</span>
              </div>
              <div className="flex items-center gap-2">
                <Minus className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-bold">{data.neutral}%</span>
              </div>
              <div className="flex items-center gap-2">
                <ThumbsDown className="w-4 h-4 text-[#EF4444]" />
                <span className="text-sm font-bold">{data.negative}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold">주요 키워드 클라우드</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {data.topKeywords.map((kw, i) => (
                <Badge 
                  key={i} 
                  variant="secondary" 
                  className="px-4 py-2 text-sm font-medium bg-gray-50 hover:bg-[#03C75A]/10 hover:text-[#03C75A] transition-all cursor-default"
                >
                  #{kw}
                </Badge>
              ))}
            </div>
            <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-sm text-blue-800 font-medium">
                💡 <span className="font-bold">인사이트:</span> 사용자들이 제품의 "가성비"와 "디자인"에 대해 매우 긍정적인 반응을 보이고 있습니다. 배송 속도에 대한 만족도도 높습니다.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-bold">최근 관련 포스트 (Blog/Cafe)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.recentPosts.map((post, i) => (
              <div key={i} className="p-4 border border-gray-100 rounded-xl hover:border-[#03C75A]/30 hover:bg-gray-50/50 transition-all group">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h4 className="font-bold text-[#1A1A1A] group-hover:text-[#03C75A] transition-colors">{post.title}</h4>
                    <p className="text-sm text-gray-500 line-clamp-2">{post.snippet}</p>
                  </div>
                  <Badge variant="outline" className="text-[10px] text-gray-400 font-normal">{post.date}</Badge>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex gap-2">
                    <Badge className="bg-[#03C75A]/10 text-[#03C75A] border-none text-[10px]">네이버 블로그</Badge>
                    <Badge className="bg-blue-50 text-blue-600 border-none text-[10px]">긍정</Badge>
                  </div>
                  <a href={post.url} className="text-xs text-gray-400 flex items-center gap-1 hover:text-[#1A1A1A]">
                    원문보기 <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
