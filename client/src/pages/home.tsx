import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { TimelineTab } from "@/components/timeline-tab";
import { ComparisonTab } from "@/components/comparison-tab";
import { QuizTab } from "@/components/quiz-tab";
import { NavigatorTab } from "@/components/navigator-tab";
import { FactsTab } from "@/components/facts-tab";
import { ThemeToggle } from "@/components/theme-toggle";
import { Calendar, Scale, Target, BookOpen, Lightbulb, Waves } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-gradient-to-br from-[hsl(210,50%,20%)] to-[hsl(203,89%,30%)] text-white py-6 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Waves className="w-8 h-8" />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">InfoDrainage Explorer</h1>
          </div>
          <p className="text-sm md:text-base opacity-90">Interactive Timeline &bull; Technical Comparison &bull; Quiz &bull; Help Navigator</p>
          <p className="text-xs opacity-60 mt-1">Based on InfoDrainage 2026.4 documentation | Built by Robert Dickinson | swmm5.org</p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-4">
        <Tabs defaultValue="timeline" className="w-full">
          <div className="flex items-center gap-2 mb-4">
            <TabsList className="flex-1 flex-wrap h-auto gap-1 p-1" data-testid="nav-tabs">
              <TabsTrigger value="timeline" className="gap-1.5" data-testid="tab-timeline">
                <Calendar className="w-4 h-4" />
                <span className="hidden sm:inline">Timeline</span>
              </TabsTrigger>
              <TabsTrigger value="comparison" className="gap-1.5" data-testid="tab-comparison">
                <Scale className="w-4 h-4" />
                <span className="hidden sm:inline">Comparison</span>
              </TabsTrigger>
              <TabsTrigger value="quiz" className="gap-1.5" data-testid="tab-quiz">
                <Target className="w-4 h-4" />
                <span className="hidden sm:inline">Quiz</span>
              </TabsTrigger>
              <TabsTrigger value="navigator" className="gap-1.5" data-testid="tab-navigator">
                <BookOpen className="w-4 h-4" />
                <span className="hidden sm:inline">Help Nav</span>
              </TabsTrigger>
              <TabsTrigger value="facts" className="gap-1.5" data-testid="tab-facts">
                <Lightbulb className="w-4 h-4" />
                <span className="hidden sm:inline">Key Facts</span>
              </TabsTrigger>
            </TabsList>
            <ThemeToggle />
          </div>

          <TabsContent value="timeline"><TimelineTab /></TabsContent>
          <TabsContent value="comparison"><ComparisonTab /></TabsContent>
          <TabsContent value="quiz"><QuizTab /></TabsContent>
          <TabsContent value="navigator"><NavigatorTab /></TabsContent>
          <TabsContent value="facts"><FactsTab /></TabsContent>
        </Tabs>
      </div>

      <footer className="border-t border-border py-6 px-4 text-center text-sm text-muted-foreground mt-8">
        <p>InfoDrainage Explorer v1.0 | Data from Autodesk InfoDrainage 2026.4 Help System</p>
        <p className="mt-1">
          Created by Robert Dickinson |{" "}
          <a href="https://swmm5.org" target="_blank" rel="noopener noreferrer" className="text-chart-1 hover:underline" data-testid="link-swmm5">swmm5.org</a>
        </p>
        <p className="mt-1 text-xs text-muted-foreground/70">Coverage: ~53 pages loaded (~35% of help system) | Not affiliated with Autodesk official documentation</p>
      </footer>
    </div>
  );
}
