import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Trusted IPs", value: 45, packets: 22451, color: "var(--neon-green)" },
  { name: "Suspicious IPs", value: 30, packets: 14967, color: "var(--neon-orange)" },
  { name: "Blocked IPs", value: 15, packets: 7483, color: "var(--neon-red)" },
  { name: "Unknown Sources", value: 10, packets: 4988, color: "var(--neon-purple)" },
];

export function TrafficDonut() {
  return (
    <div className="glass neon-border-cyan rounded-xl p-4 grid-bg">
      <h3 className="font-display text-base uppercase tracking-widest neon-text-cyan mb-2">
        Traffic Distribution
      </h3>
      <div className="flex items-center gap-3">
        <div className="relative h-36 w-36 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={42}
                outerRadius={62}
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
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-lg font-bold neon-text-cyan">100%</span>
            <span className="text-[9px] uppercase tracking-widest text-muted-foreground">Total Traffic</span>
          </div>
        </div>
        <ul className="flex-1 space-y-1 text-xs">
          {data.map((d) => (
            <li key={d.name} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="h-2 w-2 rounded-full shrink-0" style={{ background: d.color, boxShadow: `0 0 6px ${d.color}` }} />
                <span className="truncate">{d.name}</span>
              </div>
              <div className="text-right font-mono">
                <div style={{ color: d.color }}>{d.value}%</div>
                <div className="text-[9px] text-muted-foreground">{d.packets.toLocaleString()}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
