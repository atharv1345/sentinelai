import { UserX, Crosshair, BrainCircuit, ShieldCheck, Ghost, CheckCircle2 } from "lucide-react";
import { useAttackStore, timeOf, type AttackStage } from "@/lib/attack-store";

const steps: { stage: AttackStage; icon: typeof UserX; title: string; color: string }[] = [
  { stage: "source", icon: UserX, title: "Attack Source", color: "var(--neon-red)" },
  { stage: "detected", icon: Crosshair, title: "Detected", color: "var(--neon-orange)" },
  { stage: "decision", icon: BrainCircuit, title: "Decision", color: "var(--neon-cyan)" },
  { stage: "response", icon: ShieldCheck, title: "Response", color: "var(--neon-green)" },
  { stage: "deception", icon: Ghost, title: "Deception", color: "var(--neon-orange)" },
  { stage: "contained", icon: CheckCircle2, title: "Contained", color: "var(--neon-green)" },
];

const order: AttackStage[] = ["source", "detected", "decision", "response", "deception", "contained"];

export function AttackFlow() {
  const store = useAttackStore();
  const a = store.attack;
  const currentIdx = order.indexOf(a.stage);

  const subtitles: Record<AttackStage, string> = {
    source: `${a.ip}\n${a.country}`,
    detected: `${a.type}\n${timeOf(a.startedAt + 1000)}`,
    decision: `Risk Score ${a.riskScore.toFixed(1)}\n${timeOf(a.startedAt + 2000)}`,
    response: `IP Blocked\n${timeOf(a.startedAt + 3000)}`,
    deception: `Honeypot Redirect\n${timeOf(a.startedAt + 4000)}`,
    contained: `Attack Neutralized\n${timeOf(a.startedAt + 5000)}`,
  };

  return (
    <div className="glass rounded-xl border border-[color-mix(in_oklab,var(--neon-cyan)_20%,transparent)] p-5">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-display text-sm uppercase tracking-[0.2em] text-foreground/90">
          Attack Flow – Real Time
        </h3>
        <span className="flex items-center gap-1.5 rounded-full border border-[var(--neon-green)] bg-[color-mix(in_oklab,var(--neon-green)_15%,transparent)] px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-[var(--neon-green)]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--neon-green)]" />
          Live
        </span>
      </div>

      <div className="flex items-start justify-between gap-1">
        {steps.map((s, i) => {
          const active = i <= currentIdx;
          const color = active ? s.color : "color-mix(in oklab, var(--foreground) 25%, transparent)";
          return (
            <div key={s.stage} className="flex flex-1 items-start">
              <div className="flex flex-1 flex-col items-center text-center">
                <div
                  className="relative flex h-14 w-14 items-center justify-center rounded-full transition-all"
                  style={{
                    border: `2px solid ${color}`,
                    background: active ? `color-mix(in oklab, ${s.color} 12%, transparent)` : "transparent",
                    boxShadow: active ? `0 0 20px color-mix(in oklab, ${s.color} 60%, transparent)` : "none",
                  }}
                >
                  <s.icon className="h-6 w-6" style={{ color }} />
                  {i === currentIdx && (
                    <span
                      className="absolute inset-0 rounded-full"
                      style={{ animation: "pulse-glow 1.5s ease-in-out infinite", boxShadow: `0 0 0 2px ${s.color}` }}
                    />
                  )}
                </div>
                <div
                  className="mt-2 text-xs font-semibold"
                  style={{ color: active ? s.color : "var(--muted-foreground)" }}
                >
                  {s.title}
                </div>
                <div className="mt-1 whitespace-pre-line text-[10px] text-muted-foreground">
                  {active ? subtitles[s.stage] : "—"}
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className="mt-7 flex-1">
                  <svg width="100%" height="2" className="overflow-visible">
                    <line
                      x1="0"
                      y1="1"
                      x2="100%"
                      y2="1"
                      stroke={i < currentIdx ? steps[i + 1].color : "color-mix(in oklab, var(--foreground) 20%, transparent)"}
                      strokeWidth="2"
                      strokeDasharray="5,4"
                      style={{
                        filter: i < currentIdx ? `drop-shadow(0 0 4px ${steps[i + 1].color})` : "none",
                        animation: i < currentIdx ? "flow 1.5s linear infinite" : "none",
                      }}
                    />
                    <polygon
                      points="0,-4 8,0 0,4"
                      transform="translate(100%, 1)"
                      fill={i < currentIdx ? steps[i + 1].color : "color-mix(in oklab, var(--foreground) 25%, transparent)"}
                      style={{ filter: i < currentIdx ? `drop-shadow(0 0 4px ${steps[i + 1].color})` : "none" }}
                    />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
