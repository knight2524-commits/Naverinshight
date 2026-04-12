/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  LayoutDashboard, 
  Search, 
  ShoppingBag, 
  MessageSquare, 
  FileText, 
  Settings,
  Menu,
  X,
  TrendingUp,
  BarChart3
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { TooltipProvider } from "@/components/ui/tooltip";

// Views
import Dashboard from "./components/Dashboard";
import KeywordExplorer from "./components/KeywordExplorer";
import ShoppingTrends from "./components/ShoppingTrends";
import SentimentAnalysis from "./components/SentimentAnalysis";
import MarketReportView from "./components/MarketReportView";
import { fetchMarketData } from "./services/geminiService";
import { MarketData } from "./types";

type ViewType = "dashboard" | "keyword" | "shopping" | "sentiment" | "report";

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [isAnalyzed, setIsAnalyzed] = useState(false);
  const [marketData, setMarketData] = useState<MarketData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const navItems = [
    { id: "dashboard", label: "대시보드", icon: LayoutDashboard },
    { id: "keyword", label: "키워드 분석", icon: Search },
    { id: "shopping", label: "쇼핑 트렌드", icon: ShoppingBag },
    { id: "sentiment", label: "여론 분석", icon: MessageSquare },
    { id: "report", label: "AI 리포트", icon: FileText },
  ];

  const handleAnalyze = async (keyword?: string) => {
    const targetKeyword = keyword || searchKeyword;
    if (targetKeyword.trim()) {
      setIsLoading(true);
      setIsAnalyzed(true);
      try {
        const data = await fetchMarketData(targetKeyword);
        setMarketData(data);
      } catch (error) {
        console.error("Failed to fetch market data:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  if (!isAnalyzed) {
    return (
      <div className="h-screen w-full bg-[#F8F9FA] flex flex-col items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl text-center space-y-8"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="p-4 bg-white rounded-2xl shadow-sm border border-[#E5E7EB]">
              <BarChart3 className="w-12 h-12 text-[#03C75A]" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-[#1A1A1A]">
              Naver <span className="text-[#03C75A]">Insight</span>
            </h1>
            <p className="text-gray-500 text-lg">
              네이버 데이터를 기반으로 한 스마트 시장 조사 툴
            </p>
          </div>

          <div className="relative group">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
              <Search className="w-6 h-6 text-gray-400 group-focus-within:text-[#03C75A] transition-colors" />
            </div>
            <input 
              type="text"
              placeholder="분석할 키워드를 입력하세요 (예: 캠핑용품, 마스크, 영양제)"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
              className="w-full pl-16 pr-32 py-6 bg-white border-2 border-[#E5E7EB] rounded-2xl text-xl shadow-sm focus:outline-none focus:border-[#03C75A] focus:ring-4 focus:ring-[#03C75A]/10 transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <Button 
                onClick={handleAnalyze}
                className="bg-[#03C75A] hover:bg-[#02b350] text-white px-8 py-6 rounded-xl text-lg font-bold shadow-lg shadow-[#03C75A]/20"
              >
                분석하기
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {["캠핑용품", "마스크", "영양제", "스마트워치"].map((kw) => (
              <button
                key={kw}
                onClick={() => {
                  setSearchKeyword(kw);
                  handleAnalyze(kw);
                }}
                className="px-4 py-2 bg-white border border-[#E5E7EB] rounded-full text-sm text-gray-600 hover:border-[#03C75A] hover:text-[#03C75A] transition-all shadow-sm"
              >
                #{kw}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="flex h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans overflow-hidden">
        {/* Sidebar */}
        <motion.aside
          initial={false}
          animate={{ width: isSidebarOpen ? 260 : 80 }}
          className="relative flex flex-col bg-white border-r border-[#E5E7EB] z-20"
        >
          <div className="p-6 flex items-center justify-between">
            {isSidebarOpen ? (
              <button 
                onClick={() => setIsAnalyzed(false)}
                className="flex items-center gap-2 font-bold text-xl tracking-tight text-[#03C75A] hover:opacity-80 transition-opacity"
              >
                <BarChart3 className="w-6 h-6" />
                <span>Naver Insight</span>
              </button>
            ) : (
              <BarChart3 
                className="w-6 h-6 text-[#03C75A] mx-auto cursor-pointer hover:opacity-80" 
                onClick={() => setIsAnalyzed(false)}
              />
            )}
          </div>

          <ScrollArea className="flex-1 px-4">
            <nav className="space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id as ViewType)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group",
                    activeView === item.id 
                      ? "bg-[#03C75A]/10 text-[#03C75A]" 
                      : "text-[#6B7280] hover:bg-gray-100 hover:text-[#1A1A1A]"
                  )}
                >
                  <item.icon className={cn(
                    "w-5 h-5 flex-shrink-0",
                    activeView === item.id ? "text-[#03C75A]" : "group-hover:text-[#1A1A1A]"
                  )} />
                  {isSidebarOpen && <span className="font-medium">{item.label}</span>}
                </button>
              ))}
            </nav>
          </ScrollArea>

          <div className="p-4 border-t border-[#E5E7EB]">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="w-full flex items-center gap-3 px-3 py-2 text-[#6B7280] hover:bg-gray-100 rounded-lg transition-colors"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 mx-auto" />}
              {isSidebarOpen && <span className="font-medium">접기</span>}
            </button>
          </div>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          {/* Header */}
          <header className="h-16 bg-white border-bottom border-[#E5E7EB] flex items-center justify-between px-8 z-10">
            <div className="flex items-center gap-4">
              <h2 className="text-lg font-semibold text-[#1A1A1A]">
                {navItems.find(i => i.id === activeView)?.label}
              </h2>
              <Separator orientation="vertical" className="h-4" />
              <div className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-full">
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Current Keyword:</span>
                <span className="text-sm font-bold text-[#03C75A]">{searchKeyword}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text"
                  placeholder="키워드 검색..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
                  className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#03C75A]/20 focus:border-[#03C75A] transition-all w-64"
                />
              </div>
              <Button 
                size="sm" 
                onClick={handleAnalyze}
                className="bg-[#03C75A] hover:bg-[#02b350] text-white rounded-full px-6"
              >
                분석하기
              </Button>
            </div>
          </header>

          {/* View Container */}
          <div className="flex-1 overflow-y-auto p-8">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-full space-y-4"
                >
                  <div className="w-12 h-12 border-4 border-[#03C75A] border-t-transparent rounded-full animate-spin" />
                  <p className="text-gray-500 font-medium">AI가 시장 데이터를 분석 중입니다...</p>
                </motion.div>
              ) : marketData ? (
                <motion.div
                  key={activeView}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="max-w-7xl mx-auto"
                >
                  {activeView === "dashboard" && <Dashboard data={marketData.keywordData} sentiment={marketData.sentiment} />}
                  {activeView === "keyword" && <KeywordExplorer data={marketData.keywordData} />}
                  {activeView === "shopping" && <ShoppingTrends data={marketData.shoppingTrends} />}
                  {activeView === "sentiment" && <SentimentAnalysis data={marketData.sentiment} />}
                  {activeView === "report" && <MarketReportView keyword={searchKeyword} marketData={marketData} />}
                </motion.div>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <p className="text-gray-400">데이터를 불러올 수 없습니다. 다시 시도해주세요.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
}
