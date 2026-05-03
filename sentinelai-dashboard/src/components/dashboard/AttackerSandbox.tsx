import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useAttackStore, elapsed } from "@/lib/attack-store";

export function AttackerSandbox() {
  const store = useAttackStore();
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const a = store.attack;

  return (
    <div className="glass rounded-xl border border-[color-mix(in_oklab,var(--neon-purple)_30%,transparent)] p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-display text-sm uppercase tracking-[0.2em] text-foreground/90">
          Attacker Sandbox <span className="text-xs font-normal text-muted-foreground normal-case">(Deception)</span>
        </h3>
        <span className="flex items-center gap-1.5 rounded-full border border-[var(--neon-green)] bg-[color-mix(in_oklab,var(--neon-green)_15%,transparent)] px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-[var(--neon-green)]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--neon-green)]" />
          Live
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Fake login window */}
        <div className="rounded-lg border border-white/10 bg-black/50 p-3">
          <div className="mb-2 flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--neon-red)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--neon-orange)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--neon-green)]" />
          </div>
          <div className="text-center text-sm font-semibold text-foreground/90">Fake Login Page</div>
          <div className="mt-3 space-y-2 text-xs">
            <div>
              <div className="text-muted-foreground">Username</div>
              <div className="rounded border border-white/10 bg-black/40 px-2 py-1 font-mono">hacker123</div>
            </div>
            <div>
              <div className="text-muted-foreground">Password</div>
              <div className="rounded border border-white/10 bg-black/40 px-2 py-1 font-mono">••••••••••</div>
            </div>
            <div className="flex items-center gap-1.5 text-[var(--neon-green)]">
              <CheckCircle2 className="h-3 w-3" />
              <span>Login Successful</span>
            </div>
            <div className="text-center text-muted-foreground italic">Redirecting...</div>
          </div>
        </div>

        <dl className="space-y-2 text-sm">
          <Row label="Attacker IP" value={<span className="font-mono text-[var(--neon-cyan)]">{a.ip}</span>} />
          <Row label="Time Connected" value={<span className="font-mono">{elapsed(a.startedAt)}</span>} />
          <Row label="Requests Captured" value={<span className="font-mono text-[var(--neon-orange)]">{a.requests + Math.floor((Date.now() - a.startedAt) / 1500)}</span>} />
          <Row label="Data Collected" value={<span className="text-right text-xs text-foreground/80">Login Attempts, IP Info,<br />User Agent, Behavior</span>} />
          <div className="border-t border-white/10 pt-2">
            <span className="text-xs text-muted-foreground">Status: </span>
            <span className="text-sm font-semibold text-[var(--neon-orange)]">Engaging Attacker</span>
          </div>
        </dl>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right">{value}</dd>
    </div>
  );
}
