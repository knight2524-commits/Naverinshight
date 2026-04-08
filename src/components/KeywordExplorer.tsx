/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, TrendingUp, Monitor, Smartphone } from "lucide-react";
import { MOCK_KEYWORD_DATA } from "../mockData";

export default function KeywordExplorer({ keyword }: { keyword: string }) {
  const data = MOCK_KEYWORD_DATA[keyword] || MOCK_KEYWORD_DATA["캠핑용품"];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-gradient-to-br from-[#03C75A] to-[#02b350] text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium opacity-80">전체 검색량</p>
              <TrendingUp className="w-5 h-5 opacity-80" />
            </div>
            <h3 className="text-3xl font-bold mt-2">{data.monthlySearchVolume.total.toLocaleString()}</h3>
            <div className="mt-4 flex gap-4 text-xs font-medium">
              <div className="flex items-center gap-1">
                <Monitor className="w-3 h-3" /> PC: {data.monthlySearchVolume.pc.toLocaleString()}
              </div>
              <div className="flex items-center gap-1">
                <Smartphone className="w-3 h-3" /> Mobile: {data.monthlySearchVolume.mobile.toLocaleString()}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-gray-500">경쟁 강도</p>
            <div className="mt-2 flex items-end gap-2">
              <h3 className="text-3xl font-bold">{data.competition}</h3>
              <Badge variant="secondary" className="mb-1">상위 5%</Badge>
            </div>
            <p className="text-xs text-gray-400 mt-2">광고 경쟁이 매우 치열한 키워드입니다.</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-gray-500">예상 클릭률 (CTR)</p>
            <h3 className="text-3xl font-bold mt-2">4.2%</h3>
            <div className="mt-4 w-full bg-gray-100 h-2 rounded-full overflow-hidden">
              <div className="bg-[#03C75A] h-full w-[42%]" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-bold">연관 키워드 상세 분석</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>키워드</TableHead>
                <TableHead className="text-right">월간 검색량</TableHead>
                <TableHead className="text-right">클릭수</TableHead>
                <TableHead className="text-right">클릭률</TableHead>
                <TableHead className="text-right">경쟁정도</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.relatedKeywords.map((kw, i) => (
                <TableRow key={i} className="group cursor-pointer">
                  <TableCell className="font-medium group-hover:text-[#03C75A] transition-colors">{kw}</TableCell>
                  <TableCell className="text-right">{(Math.random() * 50000 + 10000).toFixed(0).toLocaleString()}</TableCell>
                  <TableCell className="text-right">{(Math.random() * 2000 + 500).toFixed(0)}</TableCell>
                  <TableCell className="text-right">{(Math.random() * 5 + 1).toFixed(1)}%</TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline" className="font-normal">중간</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
