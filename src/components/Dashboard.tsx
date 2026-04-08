/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  MessageSquare,
  ArrowUpRight
} from "lucide-react";
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import { MOCK_KEYWORD_DATA, MOCK_SENTIMENT } from "../mockData";
import { cn } from "@/lib/utils";

export default function Dashboard({ keyword }: { keyword: string }) {
  const data = MOCK_KEYWORD_DATA[keyword] || MOCK_KEYWORD_DATA["캠핑용품"];
  
  const stats = [
    { label: "총 검색량", value: data.monthlySearchVolume.total.toLocaleString(), change: "+12.5%", trend: "up", icon: TrendingUp },
    { label: "경쟁 강도", value: data.competition, change: "높음", trend: "neutral", icon: Users },
    { label: "쇼핑 클릭", value: "45,200", change: "+8.2%", trend: "up", icon: ShoppingBag },
    { label: "긍정 여론", value: `${MOCK_SENTIMENT.positive}%`, change: "+5.4%", trend: "up", icon: MessageSquare },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-[#03C75A]/10 transition-colors">
                  <stat.icon className="w-5 h-5 text-gray-500 group-hover:text-[#03C75A]" />
                </div>
                <Badge variant="secondary" className={cn(
                  "text-[10px] font-bold",
                  stat.trend === "up" ? "text-green-600 bg-green-50" : "text-gray-500 bg-gray-50"
                )}>
                  {stat.change}
                </Badge>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-bold">월간 검색 트렌드</CardTitle>
            <Badge variant="outline" className="text-[#03C75A] border-[#03C75A]">최근 1년</Badge>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.seasonality}>
                <defs>
                  <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#03C75A" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#03C75A" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#9CA3AF' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#9CA3AF' }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="volume" 
                  stroke="#03C75A" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorVolume)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold">인기 연관 키워드</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.relatedKeywords.map((kw, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-gray-400 w-4">{i + 1}</span>
                    <span className="text-sm font-medium">{kw}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[#03C75A] transition-colors" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
