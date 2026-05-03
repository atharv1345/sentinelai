import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Brute Force", value: 42, color: "var(--neon-red)" },
  { name: "Traffic Spike", value: 25, color: "var(--neon-orange)" },
  { name: "Suspicious API", value: 18, color: "var(--neon-cyan)" },
  { name: "Malware", value: 10, color: "var(--neon-purple)" },
  { name: "Other", value: 5, color: "color-mix(in oklab, var(--foreground) 40%, transparent)" },
];

export function ThreatDistribution() {
  return (
    <div className="glass flex h-full flex-col gap-3 rounded-xl border border-[color-mix(in_oklab,var(--neon-cyan)_20%,transparent)] p-4">
      <h3 className="font-display text-sm uppercase tracking-[0.2em] text-foreground/90">
        Threat Distribution
      </h3>
      <div className="flex flex-1 items-center gap-3 min-h-0">
        <div className="relative h-32 w-32 shrink-0">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                innerRadius={38}
                outerRadius={58}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {data.map((d, i) => (
                  <Cell key={i} fill={d.color} style={{ filter: `drop-shadow(0 0 4px ${d.color})` }} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-xl font-bold text-foreground">128</span>
            <span className="text-[9px] uppercase tracking-widest text-muted-foreground">Total</span>
          </div>
        </div>
        <ul className="flex-1 space-y-1 text-xs">
          {data.map((d) => (
            <li key={d.name} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ background: d.color, boxShadow: `0 0 4px ${d.color}` }} />
                <span className="text-foreground/85">{d.name}</span>
              </div>
              <span className="font-mono" style={{ color: d.color }}>{d.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
