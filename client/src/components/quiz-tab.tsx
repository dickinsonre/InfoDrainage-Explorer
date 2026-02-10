import { useState, useCallback, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { APP_DATA, type QuizQuestion } from "@/data/app-data";
import { Target, Lightbulb, Star, RefreshCw } from "lucide-react";

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const CATEGORY_OPTIONS = [
  { value: "all", label: "All Categories" },
  { value: "engine", label: "Engine" },
  { value: "hydrology", label: "Hydrology" },
  { value: "pipe_friction", label: "Pipe Friction" },
  { value: "cv", label: "Runoff Coefficient" },
  { value: "swc", label: "Stormwater Controls" },
  { value: "civil3d", label: "Civil 3D" },
  { value: "hgl", label: "HGL/EGL" },
  { value: "flooding", label: "Flooding" },
  { value: "history", label: "History" },
  { value: "licensing", label: "Licensing" },
  { value: "rainfall", label: "Rainfall" },
  { value: "file_formats", label: "File Formats" },
  { value: "design", label: "Design" },
];

const DIFF_OPTIONS = [
  { value: "all", label: "All" },
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Hard" },
];

export function QuizTab() {
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answered, setAnswered] = useState<Record<number, number>>({});
  const [started, setStarted] = useState(false);

  const filteredQuestions = useMemo(() => {
    let qs = [...APP_DATA.quiz];
    if (category !== "all") qs = qs.filter(q => q.cat === category);
    if (difficulty !== "all") qs = qs.filter(q => q.diff === difficulty);
    return qs;
  }, [category, difficulty]);

  const startQuiz = useCallback((limit?: number) => {
    let qs = shuffleArray(filteredQuestions);
    if (limit) qs = qs.slice(0, limit);
    if (qs.length === 0) return;
    setQuestions(qs);
    setAnswered({});
    setStarted(true);
  }, [filteredQuestions]);

  const answerQuestion = useCallback((qid: number, selectedIdx: number) => {
    if (answered[qid] !== undefined) return;
    setAnswered(prev => ({ ...prev, [qid]: selectedIdx }));
  }, [answered]);

  const score = useMemo(() => {
    let correct = 0;
    Object.entries(answered).forEach(([qid, idx]) => {
      const q = APP_DATA.quiz.find(x => x.id === Number(qid));
      if (q && idx === q.correct) correct++;
    });
    return correct;
  }, [answered]);

  const answeredCount = Object.keys(answered).length;
  const pct = answeredCount > 0 ? Math.round(score / answeredCount * 100) : 0;

  return (
    <div className="space-y-4">
      <Card className="p-4 space-y-3">
        <div>
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2" data-testid="text-quiz-heading">
            <Target className="w-5 h-5 text-chart-1" />
            InfoDrainage Technical Quiz
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Test your knowledge of InfoDrainage internals</p>
        </div>
        <div className="flex items-center gap-4 flex-wrap pt-3 border-t border-border">
          <div className="flex items-center gap-2">
            <Label className="text-sm font-medium whitespace-nowrap">Category:</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-[170px]" data-testid="select-quiz-category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORY_OPTIONS.map(opt => (
                  <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Label className="text-sm font-medium whitespace-nowrap">Difficulty:</Label>
            <Select value={difficulty} onValueChange={setDifficulty}>
              <SelectTrigger className="w-[120px]" data-testid="select-quiz-difficulty">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DIFF_OPTIONS.map(opt => (
                  <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button
            onClick={() => startQuiz(10)}
            data-testid="button-quiz-start"
            disabled={filteredQuestions.length === 0}
          >
            <RefreshCw className="w-4 h-4 mr-1" />
            Start Quiz (10 Qs)
          </Button>
          <Button
            variant="secondary"
            onClick={() => startQuiz()}
            data-testid="button-quiz-all"
            disabled={filteredQuestions.length === 0}
          >
            All Questions ({filteredQuestions.length})
          </Button>
        </div>
      </Card>

      {started && questions.length > 0 && (
        <div className="space-y-4">
          {questions.map((q, idx) => {
            const isAnswered = answered[q.id] !== undefined;
            const selectedIdx = answered[q.id];
            const isCorrect = selectedIdx === q.correct;

            return (
              <Card key={q.id} className="p-4" data-testid={`card-quiz-question-${q.id}`}>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className="text-xs">Q{idx + 1}/{questions.length}</Badge>
                  <Badge variant="outline" className="text-xs capitalize">{q.cat.replace("_", " ")}</Badge>
                  <Badge
                    variant={q.diff === "hard" ? "destructive" : q.diff === "medium" ? "default" : "secondary"}
                    className="text-xs capitalize"
                  >
                    {q.diff}
                  </Badge>
                </div>
                <h3 className="font-semibold text-foreground mb-3">{q.q}</h3>
                <div className="space-y-2">
                  {q.opts.map((opt, oi) => {
                    let btnClass = "w-full justify-start text-left font-normal";
                    let variant: "outline" | "default" | "destructive" = "outline";
                    if (isAnswered) {
                      if (oi === q.correct) {
                        btnClass += " bg-green-100 dark:bg-green-900/30 border-green-500 text-green-800 dark:text-green-300";
                      } else if (oi === selectedIdx && !isCorrect) {
                        btnClass += " bg-red-100 dark:bg-red-900/30 border-red-500 text-red-800 dark:text-red-300";
                      }
                    }

                    return (
                      <Button
                        key={oi}
                        variant={variant}
                        className={btnClass}
                        disabled={isAnswered}
                        onClick={() => answerQuestion(q.id, oi)}
                        data-testid={`button-quiz-option-${q.id}-${oi}`}
                      >
                        <span className="font-semibold mr-2">{String.fromCharCode(65 + oi)})</span>
                        {opt}
                      </Button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <Card className="mt-3 p-3 bg-primary/5 border-l-4 border-l-primary">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-foreground">{q.explain}</p>
                    </div>
                  </Card>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {!started && (
        <Card className="p-8 text-center">
          <Target className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">Select your filters and click "Start Quiz" to begin testing your knowledge.</p>
          <p className="text-sm text-muted-foreground mt-1">{filteredQuestions.length} questions available</p>
        </Card>
      )}

      {started && (
        <Card className="p-3 bg-card">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground" data-testid="text-quiz-score">
            <Star className="w-4 h-4 text-chart-2" />
            Score: {score}/{answeredCount} ({pct}%) | {questions.length - answeredCount} remaining
          </div>
        </Card>
      )}
    </div>
  );
}
