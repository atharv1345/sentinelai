import { useEffect, useState } from "react";

function Bar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="text-foreground/80">{label}</span>
        <span className="font-mono" style={{ color }}>{value}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-black/40">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, background: color, boxShadow: `0 0 8px ${color}` }}
        />
      </div>
    </div>
  );
}

export function SystemHealth() {
  const [cpu, setCpu] = useState(23);
  const [mem, setMem] = useState(41);
  const [net, setNet] = useState(32);

  useEffect(() => {
    const id = setInterval(() => {
      setCpu((v) => Math.max(15, Math.min(85, v + (Math.random() - 0.5) * 10)));
      setMem((v) => Math.max(25, Math.min(85, v + (Math.random() - 0.5) * 6)));
      setNet((v) => Math.max(10, Math.min(80, v + (Math.random() - 0.5) * 12)));
    }, 1500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="glass flex h-full flex-col gap-3 rounded-xl border border-[color-mix(in_oklab,var(--neon-cyan)_20%,transparent)] p-4">
      <h3 className="font-display text-sm uppercase tracking-[0.2em] text-foreground/90">
        System Health
      </h3>
      <Bar label="CPU Usage" value={Math.round(cpu)} color="var(--neon-cyan)" />
      <Bar label="Memory Usage" value={Math.round(mem)} color="var(--neon-purple)" />
      <Bar label="Network I/O" value={Math.round(net)} color="var(--neon-green)" />
      <div className="mt-auto">
        <div className="mb-1 flex items-center justify-between text-xs">
          <span className="text-foreground/80">Threat Load</span>
          <span className="text-[var(--neon-green)]">Low</span>
        </div>
        <Sparkline />
      </div>
    </div>
  );
}

function Sparkline() {
  const data = [4, 6, 5, 8, 6, 9, 7, 5, 8, 6, 4, 7, 5, 6, 4];
  const w = 200, h = 30;
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`)
    .join(" ");
  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <polyline
        fill="none"
        stroke="var(--neon-green)"
        strokeWidth="1.5"
        points={pts}
        style={{ filter: `drop-shadow(0 0 3px var(--neon-green))` }}
      />
    </svg>
  );
}
