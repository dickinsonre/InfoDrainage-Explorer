import { Card } from "@/components/ui/card";
import { APP_DATA } from "@/data/app-data";
import { Lightbulb, Cpu, Ruler, Droplets, CloudRain, Leaf, Key, Layers, Link } from "lucide-react";

function FactCard({ icon: Icon, title, children, testId }: { icon: typeof Cpu; title: string; children: React.ReactNode; testId: string }) {
  return (
    <Card className="p-4 space-y-2" data-testid={testId}>
      <div className="flex items-center gap-2">
        <div className="w-1 h-6 rounded-full bg-chart-1 flex-shrink-0" />
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <Icon className="w-4 h-4 text-chart-1" />
          {title}
        </h3>
      </div>
      {children}
    </Card>
  );
}

function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm mt-2">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="text-left p-1.5 text-muted-foreground font-medium border-b border-border">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} className="border-b border-border last:border-0">
              {row.map((cell, ci) => (
                <td key={ci} className="p-1.5 text-foreground">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EquationBox({ equation }: { equation: string }) {
  return (
    <div className="bg-[hsl(210,40%,15%)] dark:bg-[hsl(210,20%,10%)] text-green-400 p-3 rounded-md font-mono text-sm overflow-x-auto my-2" data-testid="text-equation">
      {equation}
    </div>
  );
}

function KVRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-1 border-b border-border last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

export function FactsTab() {
  const f = APP_DATA.facts;

  return (
    <div className="space-y-4">
      <Card className="p-4" data-testid="card-facts-header">
        <h2 className="text-lg font-semibold text-foreground flex items-center gap-2" data-testid="text-facts-heading">
          <Lightbulb className="w-5 h-5 text-chart-2" />
          Key Technical Facts
        </h2>
        <p className="text-sm text-muted-foreground mt-1">Essential InfoDrainage technical data at a glance</p>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <FactCard icon={Cpu} title="Simulation Engine" testId="card-fact-engine">
          <p className="text-xl font-bold text-chart-1" data-testid="text-engine-name">{f.engine.name}</p>
          <KVRow label="Routing" value={f.engine.routing} />
          <KVRow label="Equations" value={f.engine.equations} />
          <KVRow label="Adopted in" value={`Version ${f.engine.adopted}`} />
        </FactCard>

        <FactCard icon={Ruler} title="Manning Formula" testId="card-fact-manning">
          <EquationBox equation={f.manning.equation} />
          <KVRow label="Default n" value={f.manning.default_n} />
        </FactCard>

        <FactCard icon={Ruler} title="Colebrook-White Formula" testId="card-fact-colebrook">
          <EquationBox equation={f.colebrook_white.equation} />
          <KVRow label="ks (storm)" value={f.colebrook_white.ks_storm} />
          <KVRow label="ks (sanitary)" value={f.colebrook_white.ks_sanitary} />
          <KVRow label="Viscosity" value={f.colebrook_white.viscosity} />
        </FactCard>

        <FactCard icon={Droplets} title="Volumetric Runoff Coefficient" testId="card-fact-cv">
          <EquationBox equation={f.cv.equation} />
          <KVRow label="Default Cv" value={f.cv.default} />
          <KVRow label="Range" value={f.cv.range} />
          <KVRow label="Winter" value={f.cv.winter} />
          <KVRow label="Cv x Cr" value={f.cv.cv_times_cr} />
        </FactCard>

        <FactCard icon={CloudRain} title="Runoff Methods" testId="card-fact-runoff">
          <p className="text-xl font-bold text-chart-1" data-testid="text-runoff-count">{f.runoff_methods} methods</p>
          <p className="text-sm text-muted-foreground">SCS, SBUH, ToC, FSR, FEH, ReFH, ReFH2, Laurenson, Modified Rational, SWMM, Time-Area, Green Roof, Sanitary, and more</p>
        </FactCard>

        <FactCard icon={Leaf} title="SWC Innovation" testId="card-fact-swc">
          <p className="text-sm text-foreground" data-testid="text-swc-innovation">{f.swc_innovation}</p>
        </FactCard>

        <FactCard icon={Key} title="Licensing Tiers" testId="card-fact-licensing">
          {f.licensing_tiers.map((t, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-foreground" data-testid={`text-license-tier-${i}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-chart-1 flex-shrink-0" />
              {t}
            </div>
          ))}
        </FactCard>

        <FactCard icon={Layers} title="Conductivity Rates" testId="card-fact-conductivity">
          <DataTable
            headers={["Material", "Porosity", "Conductivity"]}
            rows={f.conductivity.map(c => [c.material, c.porosity, c.k])}
          />
        </FactCard>

        <FactCard icon={Link} title="Civil 3D Integration" testId="card-fact-civil3d">
          <KVRow label="Min version" value={f.c3d_min_version} />
          <KVRow label="Native format" value={f.file_format} />
          <KVRow label="Results migration" value="HGL, EGL, Velocity, Flow Rate" />
        </FactCard>
      </div>
    </div>
  );
}
