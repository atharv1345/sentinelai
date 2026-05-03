import { LayoutDashboard, Activity, Clock, Ghost, Server, FileText, Brain, Settings, Zap, Lock, TrendingUp, Code2, Bug, Shield } from "lucide-react";
import { useState } from "react";
import { attackStore, type AttackType } from "@/lib/attack-store";

const nav = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: Activity, label: "Threat Monitor" },
  { icon: Clock, label: "Attack Timeline" },
  { icon: Ghost, label: "Deception Center" },
  { icon: Server, label: "Assets" },
  { icon: FileText, label: "Reports" },
  { icon: Brain, label: "AI Copilot" },
  { icon: Settings, label: "Settings" },
];

const sims: { icon: typeof Lock; label: AttackType }[] = [
  { icon: Lock, label: "Brute Force" },
  { icon: TrendingUp, label: "Traffic Spike" },
  { icon: Code2, label: "Suspicious API" },
  { icon: Bug, label: "Malware Upload" },
];

export function Sidebar() {
  const [mode, setMode] = useState<"Preview" | "Live">("Preview");

  return (
    <aside className="flex h-full w-[240px] shrink-0 flex-col gap-4 border-r border-border bg-card p-4">
      <div className="flex items-center gap-2">
        <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-primary bg-primary/10">
          <Shield className="h-5 w-5 text-primary" />
        </div>
        <div className="leading-tight">
          <div className="font-display text-lg font-bold text-primary">SentinelAI</div>
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Prototype Preview</div>
        </div>
      </div>

      <nav className="flex flex-col gap-1">
        {nav.map((item) => (
          <button
            key={item.label}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
              item.active
                ? "bg-primary/10 text-primary border border-primary"
                : "text-foreground/70 hover:bg-muted hover:text-foreground"
            }`}
          >
            <item.icon className="h-4 w-4" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-2 rounded-xl border border-border bg-muted/30 p-3">
        <div className="mb-2 text-[10px] uppercase tracking-widest text-muted-foreground">Prototype Mode</div>
        <div className="flex rounded-lg bg-black/30 p-1">
          {(["Preview", "Live"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex-1 rounded-md px-2 py-1 text-xs transition-colors ${
                mode === m ? "bg-primary text-primary-foreground font-medium" : "text-foreground/70 hover:text-foreground"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => attackStore.simulate("Brute Force")}
        className="flex items-center justify-center gap-2 rounded-lg border border-primary bg-primary/10 py-3 font-display text-sm uppercase tracking-widest text-primary hover:bg-primary/20 transition-colors"
      >
        <Zap className="h-4 w-4" />
        Simulate Attack
      </button>

      <div>
        <div className="mb-2 text-xs font-semibold text-muted-foreground">Quick Simulations</div>
        <div className="flex flex-col gap-1.5">
          {sims.map((s) => (
            <button
              key={s.label}
              onClick={() => attackStore.simulate(s.label)}
              className="flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm text-foreground/80 transition-colors hover:border-primary hover:text-primary"
            >
              <s.icon className="h-4 w-4" />
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto text-[10px] text-muted-foreground">
        SentinelAI v0.1.0
        <br />© 2026 All rights reserved.
      </div>
    </aside>
  );
}
