import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "DDoS Attack", value: 35, color: "var(--neon-red)" },
  { name: "Phishing", value: 25, color: "var(--neon-orange)" },
  { name: "Malware Injection", value: 20, color: "var(--neon-purple)" },
  { name: "SQL Injection", value: 12, color: "var(--neon-cyan)" },
  { name: "Brute Force", value: 8, color: "#ffe600" },
];

export function AttackDistribution() {
  return (
    <div className="glass neon-border-cyan rounded-xl p-5 h-full flex flex-col">
      <h3 className="font-display text-base uppercase tracking-widest neon-text-cyan mb-2">
        Attack Type Distribution
      </h3>
      <div className="flex flex-1 items-center gap-4 min-h-0">
        <div className="relative h-44 w-44 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={50}
                outerRadius={75}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
                animationDuration={1200}
              >
                {data.map((d, i) => (
                  <Cell key={i} fill={d.color} style={{ filter: `drop-shadow(0 0 6px ${d.color})` }} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-display text-xl font-bold neon-text-cyan">100%</span>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Traffic<br/>Analyzed</span>
          </div>
        </div>
        <ul className="flex-1 space-y-1.5 text-sm">
          {data.map((d) => (
            <li key={d.name} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: d.color, boxShadow: `0 0 6px ${d.color}` }}
                />
                <span className="text-foreground/90">{d.name}</span>
              </div>
              <span className="font-mono text-xs" style={{ color: d.color }}>
                {d.value}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
