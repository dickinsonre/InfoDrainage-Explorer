import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { APP_DATA, BASE_URL } from "@/data/app-data";
import { BookOpen, ChevronRight, ExternalLink, FileText } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

export function NavigatorTab() {
  const [search, setSearch] = useState("");
  const [loadedOnly, setLoadedOnly] = useState(false);

  const filteredSections = useMemo(() => {
    const term = search.toLowerCase();
    return APP_DATA.sitemap.filter(section => {
      if (loadedOnly && !section.loaded) return false;
      if (!term) return true;
      const matchesTitle = section.title.toLowerCase().includes(term);
      const matchesChildren = (section.children || []).some(c => c.title.toLowerCase().includes(term));
      return matchesTitle || matchesChildren;
    });
  }, [search, loadedOnly]);

  return (
    <div className="space-y-4">
      <Card className="p-4 space-y-3">
        <div>
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2" data-testid="text-navigator-heading">
            <BookOpen className="w-5 h-5 text-chart-1" />
            InfoDrainage Help Navigator
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Searchable documentation tree with content summaries</p>
        </div>
        <div className="flex items-center gap-4 flex-wrap pt-3 border-t border-border">
          <Input
            type="search"
            placeholder="Search help topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs"
            data-testid="input-nav-search"
          />
          <div className="flex items-center gap-2">
            <Checkbox
              id="loaded-only"
              checked={loadedOnly}
              onCheckedChange={(c) => setLoadedOnly(c === true)}
              data-testid="checkbox-loaded-only"
            />
            <Label htmlFor="loaded-only" className="text-sm cursor-pointer">Show loaded pages only</Label>
          </div>
        </div>
      </Card>

      <div className="space-y-2">
        {filteredSections.map(section => (
          <Collapsible key={section.id}>
            <Card className="overflow-visible" data-testid={`card-nav-section-${section.id}`}>
              <CollapsibleTrigger className="w-full" data-testid={`button-nav-toggle-${section.id}`}>
                <div className="flex items-center justify-between p-3 hover-elevate rounded-md cursor-pointer">
                  <div className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-90" />
                    <span className="font-semibold text-sm text-foreground">{section.title}</span>
                    {section.complete && (
                      <Badge variant="default" className="text-[10px] bg-green-600 dark:bg-green-700 text-white no-default-hover-elevate no-default-active-elevate">
                        COMPLETE
                      </Badge>
                    )}
                  </div>
                  <Badge variant={section.loaded ? "default" : "secondary"} className={`text-[10px] ${section.loaded ? "bg-green-600 dark:bg-green-700 text-white no-default-hover-elevate no-default-active-elevate" : ""}`}>
                    {section.loaded ? "Loaded" : "Not loaded"}
                  </Badge>
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="px-3 pb-3 space-y-1">
                  {section.guid && (
                    <a
                      href={`${BASE_URL}${section.guid}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-2 rounded-md text-sm text-chart-1 hover-elevate"
                      data-testid={`link-nav-autodesk-${section.id}`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Open in Autodesk Help
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {(section.children || [])
                    .filter(child => {
                      if (loadedOnly && !child.loaded) return false;
                      if (search && !child.title.toLowerCase().includes(search.toLowerCase())) return false;
                      return true;
                    })
                    .map(child => (
                      <div key={child.id} className="flex items-center justify-between p-2 rounded-md hover-elevate" data-testid={`nav-page-${child.id}`}>
                        {child.guid ? (
                          <a
                            href={`${BASE_URL}${child.guid}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-chart-1 flex items-center gap-1"
                          >
                            {child.title}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <span className="text-sm text-foreground">{child.title}</span>
                        )}
                        <Badge variant={child.loaded ? "default" : "secondary"} className={`text-[10px] ${child.loaded ? "bg-green-600 dark:bg-green-700 text-white no-default-hover-elevate no-default-active-elevate" : ""}`}>
                          {child.loaded ? "Loaded" : "Not loaded"}
                        </Badge>
                      </div>
                    ))}
                </div>
              </CollapsibleContent>
            </Card>
          </Collapsible>
        ))}
      </div>
    </div>
  );
}
