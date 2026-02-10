import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { APP_DATA } from "@/data/app-data";
import { Scale, Check, X, Star } from "lucide-react";

export function ComparisonTab() {
  const [filter, setFilter] = useState("all");
  const [diffOnly, setDiffOnly] = useState(false);

  const { rows, totalRows, diffRows } = useMemo(() => {
    let total = 0;
    let diffs = 0;
    const result: { cat: string; features: typeof APP_DATA.comparison[0]["features"] }[] = [];

    APP_DATA.comparison.forEach(cat => {
      if (filter !== "all" && cat.cat !== filter) return;
      const filteredFeatures = cat.features.filter(f => {
        const allSame = f.vals.every(v => JSON.stringify(v) === JSON.stringify(f.vals[0]));
        total++;
        if (!allSame) diffs++;
        if (diffOnly && allSame) return false;
        return true;
      });
      if (filteredFeatures.length > 0) {
        result.push({ cat: cat.cat, features: filteredFeatures });
      }
    });

    return { rows: result, totalRows: total, diffRows: diffs };
  }, [filter, diffOnly]);

  function renderVal(v: string | boolean) {
    if (v === true) return <span className="flex items-center gap-1 text-green-600 dark:text-green-400 font-semibold"><Check className="w-4 h-4" /> Yes</span>;
    if (v === false) return <span className="flex items-center gap-1 text-destructive"><X className="w-4 h-4" /> No</span>;
    return <span className="text-foreground">{v}</span>;
  }

  return (
    <div className="space-y-4">
      <Card className="p-4 space-y-3">
        <div>
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2" data-testid="text-comparison-heading">
            <Scale className="w-5 h-5 text-chart-1" />
            InfoDrainage vs SWMM5 vs ICM
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Side-by-side technical feature comparison</p>
        </div>
        <div className="flex items-center gap-4 flex-wrap pt-3 border-t border-border">
          <div className="flex items-center gap-2">
            <Label className="text-sm font-medium whitespace-nowrap">Category:</Label>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-[200px]" data-testid="select-comparison-filter">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {APP_DATA.comparison.map(c => (
                  <SelectItem key={c.cat} value={c.cat}>{c.cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              id="diff-only"
              checked={diffOnly}
              onCheckedChange={(c) => setDiffOnly(c === true)}
              data-testid="checkbox-diff-only"
            />
            <Label htmlFor="diff-only" className="text-sm cursor-pointer">Highlight differences only</Label>
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="text-left p-3 font-semibold sticky top-0">Feature</th>
                <th className="text-left p-3 font-semibold sticky top-0">InfoDrainage 2026.4</th>
                <th className="text-left p-3 font-semibold sticky top-0">EPA SWMM5</th>
                <th className="text-left p-3 font-semibold sticky top-0">InfoWorks ICM</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(cat => (
                <>
                  <tr key={`cat-${cat.cat}`} className="bg-primary/10">
                    <td colSpan={4} className="p-3 font-bold text-foreground">{cat.cat}</td>
                  </tr>
                  {cat.features.map((f, fi) => {
                    const allSame = f.vals.every(v => JSON.stringify(v) === JSON.stringify(f.vals[0]));
                    return (
                      <tr
                        key={`${cat.cat}-${fi}`}
                        className={`border-b border-border hover-elevate ${!allSame ? "bg-chart-2/5" : ""}`}
                        data-testid={`row-comparison-${cat.cat}-${fi}`}
                      >
                        <td className="p-3 font-medium text-foreground">{f.name}</td>
                        {f.vals.map((v, vi) => (
                          <td key={vi} className="p-3">{renderVal(v)}</td>
                        ))}
                      </tr>
                    );
                  })}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="p-3 bg-card">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground" data-testid="text-comparison-stats">
          <Star className="w-4 h-4 text-chart-2" />
          {totalRows} features compared | {diffRows} differences found
        </div>
      </Card>
    </div>
  );
}
