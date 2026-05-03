import { Scale, Timer, ShieldCheck, Activity, Sparkles, CheckCircle2 } from "lucide-react";
import { useAttackStore, elapsed } from "@/lib/attack-store";
import { useEffect, useState } from "react";

export function ExecutiveSummary() {
  const store = useAttackStore();
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const items = [
    { icon: Scale, label: "Attack Type", value: store.attack.type },
    { icon: Timer, label: "Duration", value: elapsed(store.attack.startedAt) },
    { icon: ShieldCheck, label: "Action Taken", value: "IP Blocked" },
    { icon: Activity, label: "Systems Protected", value: "2" },
    { icon: Sparkles, label: "Risk Reduced", value: "87%" },
  ];

  return (
    <div className="glass rounded-xl border border-[color-mix(in_oklab,var(--neon-green)_25%,transparent)] p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-display text-sm uppercase tracking-[0.2em] text-foreground/90">
          Executive Summary
        </h3>
        <span className="text-xs text-muted-foreground">This Attack</span>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {items.map((it) => (
          <div key={it.label} className="flex flex-col items-center gap-1 text-center">
            <it.icon className="h-5 w-5 text-[var(--neon-cyan)]" />
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{it.label}</div>
            <div className="text-sm font-semibold text-foreground">{it.value}</div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-start gap-2 border-t border-white/10 pt-3 text-sm">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--neon-green)]" />
        <div>
          <span className="font-semibold text-[var(--neon-green)]">Outcome:</span>{" "}
          <span className="text-foreground/85">Attack successfully contained. No systems were compromised.</span>
        </div>
      </div>
    </div>
  );
}
