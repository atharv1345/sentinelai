import { ShieldCheck, ServerCrash, Server, UserX, Ghost } from "lucide-react";
import { useAttackStore } from "@/lib/attack-store";

function Sparkline({ color, data }: { color: string; data: number[] }) {
  const w = 90, h = 30;
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`)
    .join(" ");
  return (
    <svg width={w} height={h} className="shrink-0">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        points={pts}
        style={{ filter: `drop-shadow(0 0 4px ${color})` }}
      />
    </svg>
  );
}

function Bars({ color }: { color: string }) {
  const heights = [8, 14, 10, 18, 12, 22, 16, 24, 20];
  return (
    <svg width="90" height="30" className="shrink-0">
      {heights.map((h, i) => (
        <rect
          key={i}
          x={i * 10}
          y={30 - h}
          width="6"
          height={h}
          fill={color}
          style={{ filter: `drop-shadow(0 0 3px ${color})` }}
        />
      ))}
    </svg>
  );
}

export function KpiCards() {
  const store = useAttackStore();

  const cards = [
    {
      icon: ShieldCheck,
      label: "Threat Level",
      value: "LOW",
      sub: "Risk Score: 2.1 / 10",
      color: "var(--neon-green)",
      chart: <Sparkline color="var(--neon-green)" data={[3, 4, 3, 5, 4, 3, 4, 3, 2, 3]} />,
    },
    {
      icon: ServerCrash,
      label: "Attacks Blocked",
      value: String(store.attacksBlocked),
      sub: "Last 24 hours",
      color: "var(--neon-cyan)",
      chart: <Bars color="var(--neon-cyan)" />,
    },
    {
      icon: Server,
      label: "Assets Protected",
      value: "24",
      sub: "Systems",
      color: "var(--neon-purple)",
      chart: <Sparkline color="var(--neon-purple)" data={[10, 12, 11, 14, 13, 16, 18, 17, 19, 20]} />,
    },
    {
      icon: UserX,
      label: "Active Threats",
      value: "3",
      sub: "Require Attention",
      color: "var(--neon-red)",
      chart: <Sparkline color="var(--neon-red)" data={[8, 12, 9, 14, 11, 16, 13, 18, 15, 20]} />,
    },
    {
      icon: Ghost,
      label: "Deception Engaged",
      value: "2",
      sub: "Active Honeypots",
      color: "var(--neon-orange)",
      chart: <Sparkline color="var(--neon-orange)" data={[5, 7, 6, 9, 8, 11, 10, 13, 12, 15]} />,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
      {cards.map((c) => (
        <div
          key={c.label}
          className="glass rounded-xl border border-[color-mix(in_oklab,var(--neon-cyan)_15%,transparent)] p-4 hover-glow"
        >
          <div className="flex items-start justify-between">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-lg"
              style={{
                background: `color-mix(in oklab, ${c.color} 18%, transparent)`,
                border: `1px solid ${c.color}`,
                boxShadow: `0 0 10px color-mix(in oklab, ${c.color} 40%, transparent)`,
              }}
            >
              <c.icon className="h-5 w-5" style={{ color: c.color }} />
            </div>
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                {c.label}
              </div>
              <div className="font-display text-2xl font-bold" style={{ color: c.color, textShadow: `0 0 8px ${c.color}` }}>
                {c.value}
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="text-xs text-muted-foreground">{c.sub}</span>
            {c.chart}
          </div>
        </div>
      ))}
    </div>
  );
}
