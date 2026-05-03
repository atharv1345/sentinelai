import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Area, AreaChart } from "recharts";

function genData() {
  const now = new Date();
  return Array.from({ length: 16 }, (_, i) => {
    const t = new Date(now.getTime() - (15 - i) * 60_000);
    return {
      time: `${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`,
      v: 2 + Math.random() * 6 + (i / 15) * 2,
    };
  });
}

export function RiskChart() {
  const [data, setData] = useState<{ time: string; v: number }[]>([]);

  useEffect(() => {
    setData(genData());
    const id = setInterval(() => setData(genData()), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="glass flex h-full flex-col gap-2 rounded-xl border border-[color-mix(in_oklab,var(--neon-cyan)_20%,transparent)] p-4">
      <h3 className="font-display text-sm uppercase tracking-[0.2em] text-foreground/90">
        Risk Score Over Time
      </h3>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="riskFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--neon-red)" stopOpacity={0.5} />
                <stop offset="100%" stopColor="var(--neon-red)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="time" tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} interval={3} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 10]} tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} axisLine={false} tickLine={false} />
            <Area type="monotone" dataKey="v" stroke="var(--neon-red)" strokeWidth={2} fill="url(#riskFill)" style={{ filter: "drop-shadow(0 0 4px var(--neon-red))" }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
