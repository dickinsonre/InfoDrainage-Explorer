import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { APP_DATA } from "@/data/app-data";
import { Calendar, Zap, Star } from "lucide-react";

const CATEGORY_OPTIONS = [
  { value: "all", label: "All Features" },
  { value: "engine", label: "Engine" },
  { value: "swc", label: "Stormwater Controls" },
  { value: "hydrology", label: "Hydrology" },
  { value: "design", label: "Design" },
  { value: "integration", label: "Integration" },
  { value: "ui", label: "User Interface" },
  { value: "reporting", label: "Reporting" },
  { value: "rainfall", label: "Rainfall" },
  { value: "data_io", label: "Data I/O" },
  { value: "performance", label: "Performance" },
  { value: "hydraulics", label: "Hydraulics" },
];

export function TimelineTab() {
  const [filter, setFilter] = useState("all");
  const [majorOnly, setMajorOnly] = useState(false);

  const { filteredReleases, totalFeatures, majorFeatures } = useMemo(() => {
    let total = 0;
    let major = 0;
    const releases = APP_DATA.timeline.map(release => {
      let features = release.features;
      if (filter !== "all") features = features.filter(f => f.cat === filter);
      if (majorOnly) features = features.filter(f => f.major);
      total += features.length;
      major += features.filter(f => f.major).length;
      return { ...release, features };
    }).filter(r => r.features.length > 0 || filter === "all");
    return { filteredReleases: releases, totalFeatures: total, majorFeatures: major };
  }, [filter, majorOnly]);

  return (
    <div className="space-y-4">
      <Card className="p-4 space-y-3">
        <div>
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2" data-testid="text-timeline-heading">
            <Calendar className="w-5 h-5 text-chart-1" />
            InfoDrainage Product Evolution (2017-2026)
          </h2>
          <p className="text-sm text-muted-foreground mt-1" data-testid="text-timeline-subtitle">Complete history from foundation to AI-powered flood mapping</p>
        </div>
        <div className="flex items-center gap-4 flex-wrap pt-3 border-t border-border">
          <div className="flex items-center gap-2">
            <Label className="text-sm font-medium whitespace-nowrap">Filter by category:</Label>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-[180px]" data-testid="select-timeline-filter">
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
            <Checkbox
              id="major-only"
              checked={majorOnly}
              onCheckedChange={(c) => setMajorOnly(c === true)}
              data-testid="checkbox-major-only"
            />
            <Label htmlFor="major-only" className="text-sm cursor-pointer">Major features only</Label>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        {filteredReleases.map(release => (
          <div
            key={release.version}
            className="relative"
            data-testid={`timeline-release-${release.version}`}
          >
            <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-full ${release.milestone ? "bg-chart-2" : "bg-chart-1"}`} />
            <Card className="ml-4 p-4">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-chart-1 text-base" data-testid={`text-version-${release.version}`}>{release.version}</span>
                <span className="text-sm text-muted-foreground" data-testid={`text-year-${release.version}`}>{release.year}</span>
                {release.milestone && (
                  <Badge variant="default" className="bg-chart-2 text-white no-default-hover-elevate no-default-active-elevate" data-testid={`badge-milestone-${release.version}`}>
                    <Zap className="w-3 h-3 mr-1" />
                    Milestone
                  </Badge>
                )}
              </div>
              <p className="font-semibold text-foreground mt-1" data-testid={`text-headline-${release.version}`}>{release.headline}</p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {release.features.map((f, i) => {
                  let variant: "default" | "secondary" | "destructive" | "outline" = "outline";
                  let className = "";
                  if (f.transformative) {
                    variant = "destructive";
                  } else if (f.major) {
                    className = "bg-chart-2 text-white border-chart-2";
                    variant = "default";
                  }
                  return (
                    <Badge key={i} variant={variant} className={className} data-testid={`badge-feature-${release.version}-${i}`}>
                      {f.name}
                      {f.region && f.region !== "global" && (
                        <span className="ml-1 text-[10px] px-1 py-0.5 rounded bg-foreground/20 uppercase font-bold">
                          {f.region}
                        </span>
                      )}
                    </Badge>
                  );
                })}
              </div>
            </Card>
          </div>
        ))}
      </div>

      <Card className="p-3 bg-card">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground" data-testid="text-timeline-stats">
          <Star className="w-4 h-4 text-chart-2" />
          Showing {totalFeatures} features ({majorFeatures} major) across {APP_DATA.timeline.length} releases (2017-2026)
        </div>
      </Card>
    </div>
  );
}
