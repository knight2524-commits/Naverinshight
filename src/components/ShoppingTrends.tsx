/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Star, Package, TrendingUp } from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from "recharts";
import { ShoppingTrend } from "../types";

const COLORS = ['#03C75A', '#02b350', '#029e46', '#018a3d'];

export default function ShoppingTrends({ data }: { data: ShoppingTrend }) {

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold">가격대별 분포</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.priceDistribution}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                <Tooltip cursor={{ fill: '#F9FAFB' }} contentStyle={{ borderRadius: '12px', border: 'none' }} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {data.priceDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold">카테고리 점유율</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px] flex flex-col items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.marketShare}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.marketShare.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-4 w-full">
              {data.marketShare.map((share, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                  <span className="text-xs text-gray-500">{share.name} ({share.value}%)</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.topProducts.map((product, i) => (
          <Card key={i} className="border-none shadow-sm group hover:shadow-md transition-all bg-white">
            <CardContent className="p-5 space-y-4">
              <div className="flex justify-between items-start">
                <Badge className="bg-[#03C75A]/10 text-[#03C75A] border-none hover:bg-[#03C75A]/20">
                  BEST {i + 1}
                </Badge>
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="text-xs font-bold text-gray-700">{product.rating}</span>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">{product.brand}</p>
                <h4 className="font-bold text-sm line-clamp-2 h-10 leading-snug">{product.name}</h4>
              </div>

              <div className="space-y-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-bold text-[#1A1A1A]">{product.price.toLocaleString()}</span>
                  <span className="text-xs font-bold text-gray-500">원</span>
                </div>
                <Badge variant="outline" className="text-[10px] border-gray-200 text-gray-500 font-medium">
                  {product.deliveryInfo}
                </Badge>
              </div>

              <div className="flex items-center justify-between text-[10px] text-gray-400 font-medium pt-3 border-t border-gray-50">
                <div className="flex items-center gap-1">
                  <span>리뷰 {product.reviewCount.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>구매 {product.purchaseCount.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
