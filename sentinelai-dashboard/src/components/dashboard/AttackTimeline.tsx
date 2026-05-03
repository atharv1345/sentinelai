import { ArrowRight } from "lucide-react";
import { useAttackStore, type TimelineEntry } from "@/lib/attack-store";

const colorOf: Record<TimelineEntry["kind"], string> = {
  detected: "var(--neon-red)",
  high: "var(--neon-orange)",
  response: "var(--neon-cyan)",
  deception: "var(--neon-purple)",
  contained: "var(--neon-green)",
};

export function AttackTimeline() {
  const store = useAttackStore();
  return (
    <div className="glass flex h-full flex-col rounded-xl border border-[color-mix(in_oklab,var(--neon-cyan)_20%,transparent)] p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-display text-sm uppercase tracking-[0.2em] text-foreground/90">
          Attack Timeline
        </h3>
        <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[var(--neon-green)]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--neon-green)]" />
          Live Feed
        </span>
      </div>
      <ul className="flex-1 space-y-2.5 overflow-auto pr-1">
        {store.timeline.slice(0, 6).map((e) => (
          <li key={e.id} className="flex gap-3 text-sm" style={{ animation: "fade-in 0.4s ease-out" }}>
            <span className="font-mono text-xs text-muted-foreground">{e.time}</span>
            <div className="flex-1 border-l-2 pl-3" style={{ borderColor: colorOf[e.kind] }}>
              <div className="font-semibold" style={{ color: colorOf[e.kind] }}>{e.title}</div>
              <div className="text-xs text-foreground/70">{e.detail}</div>
            </div>
          </li>
        ))}
      </ul>
      <button className="mt-3 flex items-center gap-1 text-xs text-[var(--neon-cyan)] hover:underline">
        View Full Timeline <ArrowRight className="h-3 w-3" />
      </button>
    </div>
  );
}
