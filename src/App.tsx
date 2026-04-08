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

type ViewType = "dashboard" | "keyword" | "shopping" | "sentiment" | "report";

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchKeyword, setSearchKeyword] = useState("캠핑용품");

  const navItems = [
    { id: "dashboard", label: "대시보드", icon: LayoutDashboard },
    { id: "keyword", label: "키워드 분석", icon: Search },
    { id: "shopping", label: "쇼핑 트렌드", icon: ShoppingBag },
    { id: "sentiment", label: "여론 분석", icon: MessageSquare },
    { id: "report", label: "AI 리포트", icon: FileText },
  ];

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
              <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-[#03C75A]">
                <BarChart3 className="w-6 h-6" />
                <span>Naver Insight</span>
              </div>
            ) : (
              <BarChart3 className="w-6 h-6 text-[#03C75A] mx-auto" />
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
                  className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#03C75A]/20 focus:border-[#03C75A] transition-all w-64"
                />
              </div>
              <Button size="sm" className="bg-[#03C75A] hover:bg-[#02b350] text-white rounded-full px-6">
                분석하기
              </Button>
            </div>
          </header>

          {/* View Container */}
          <div className="flex-1 overflow-y-auto p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeView}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="max-w-7xl mx-auto"
              >
                {activeView === "dashboard" && <Dashboard keyword={searchKeyword} />}
                {activeView === "keyword" && <KeywordExplorer keyword={searchKeyword} />}
                {activeView === "shopping" && <ShoppingTrends keyword={searchKeyword} />}
                {activeView === "sentiment" && <SentimentAnalysis keyword={searchKeyword} />}
                {activeView === "report" && <MarketReportView keyword={searchKeyword} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
}
