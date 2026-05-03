import { useEffect, useRef, useState } from "react";

const lines = [
  "[INIT] SentinelAI threat engine online — heuristics loaded",
  "[SCAN] Anomalous traffic spike detected from 192.168.42.118",
  "[AI]   Behavior matches DDoS pattern — confidence 94.2%",
  "[ACT]  Auto-mitigation triggered — rate-limit applied",
  "[SCAN] Outbound connection to suspicious domain blocked",
  "[AI]   Phishing payload detected in email gateway #3",
  "[ACT]  Quarantine policy applied to endpoint-07",
  "[SCAN] SQL injection attempt /api/users?id=1' OR 1=1--",
  "[ACT]  WAF rule SQLI-007 triggered — request dropped",
  "[AI]   Brute force pattern from 203.0.113.45 — 412 attempts",
  "[ACT]  Account lockout enforced — IP blacklisted 24h",
  "[OK]   Perimeter secure — all threats neutralized",
];

export function LiveAnalysis() {
  const [shown, setShown] = useState<string[]>([]);
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setShown((s) => {
        const next = [...s, lines[i % lines.length]];
        return next.slice(-12);
      });
      setI((x) => x + 1);
    }, 1400);
    return () => clearInterval(id);
  }, [i]);

  useEffect(() => {
    ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: "smooth" });
  }, [shown]);

  return (
    <div className="glass neon-border-green rounded-xl p-4 flex flex-col min-h-0 flex-1">
      <h3 className="font-display text-base uppercase tracking-widest neon-text-green mb-2">
        Live Threat Analysis
      </h3>
      <div className="relative flex-1 min-h-0 overflow-hidden rounded-md bg-black/40 scanlines">
        <div ref={ref} className="h-full overflow-auto p-3 font-mono text-[11px] leading-5 text-[var(--neon-green)]">
          {shown.map((l, idx) => (
            <div key={idx} style={{ animation: "fade-in 0.4s ease-out both" }}>
              <span className="text-[var(--neon-cyan)]">›</span> {l}
            </div>
          ))}
          <div>
            <span className="text-[var(--neon-cyan)]">›</span>{" "}
            <span className="inline-block h-3 w-2 align-middle bg-[var(--neon-green)]" style={{ animation: "blink 1s step-end infinite" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
