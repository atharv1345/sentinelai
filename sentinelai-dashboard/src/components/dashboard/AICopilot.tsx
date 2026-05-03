import { Brain } from "lucide-react";
import { useAttackStore } from "@/lib/attack-store";

export function AICopilot() {
  const store = useAttackStore();
  const a = store.attack;

  const bullets = [
    `${20 + Math.floor(a.riskScore * 4)} failed login attempts in 45 seconds`,
    `Risk score increased to ${a.riskScore.toFixed(1)} (${a.riskScore >= 7 ? "High" : "Medium"})`,
    "Action Taken: IP blocked and attacker redirected to deception system",
    "Impact: Attack contained. No systems compromised.",
    "Recommendation: Monitor for related IP activity",
  ];

  return (
    <div className="glass flex h-full flex-col rounded-xl border border-[color-mix(in_oklab,var(--neon-cyan)_25%,transparent)] p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-display text-sm uppercase tracking-[0.2em] neon-text-cyan">
          AI Copilot — Explanation
        </h3>
        <button className="rounded-md border border-[color-mix(in_oklab,var(--neon-cyan)_40%,transparent)] px-3 py-1 text-xs text-[var(--neon-cyan)] hover:bg-[color-mix(in_oklab,var(--neon-cyan)_15%,transparent)]">
          View Details
        </button>
      </div>

      <p className="mb-3 text-sm leading-relaxed text-foreground/85">
        A {a.type.toLowerCase()} attempt was detected from IP{" "}
        <span className="font-mono text-[var(--neon-cyan)]">{a.ip}</span> targeting the
        authentication endpoint.
      </p>

      <ul className="mb-4 flex-1 space-y-1.5 text-sm">
        {bullets.map((b, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--neon-cyan)]" style={{ boxShadow: "0 0 6px var(--neon-cyan)" }} />
            <span className="text-foreground/85">{b}</span>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-3 border-t border-[color-mix(in_oklab,var(--neon-cyan)_15%,transparent)] pt-3">
        <Brain className="h-6 w-6 text-[var(--neon-purple)]" />
        <div className="flex-1">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">AI Confidence:</span>
            <span className="font-mono text-sm text-[var(--neon-cyan)]">96%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-black/40">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--neon-purple)] to-[var(--neon-cyan)]"
              style={{ width: "96%", boxShadow: "0 0 10px var(--neon-cyan)" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
