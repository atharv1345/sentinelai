import { useEffect, useState } from "react";
import { Bell, Moon, Settings as SettingsIcon } from "lucide-react";

export function TopBar() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hh = time ? String(time.getHours()).padStart(2, "0") : "--";
  const mm = time ? String(time.getMinutes()).padStart(2, "0") : "--";
  const ss = time ? String(time.getSeconds()).padStart(2, "0") : "--";
  const date = time
    ? time.toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })
    : "";

  return (
    <header className="flex items-center justify-between gap-6 border-b border-border px-6 py-3 glass">
      <div className="flex items-center gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">System Status</div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-40" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-sm text-emerald-500">Active Monitoring</span>
          </div>
        </div>
        <Heartbeat />
      </div>

      <div className="flex items-center gap-5">
        <div className="text-right" suppressHydrationWarning>
          <div className="font-mono text-2xl tracking-wider text-primary">
            {hh}:{mm}:{ss}
          </div>
          <div className="text-xs text-muted-foreground">{date}</div>
        </div>
        <button className="relative" aria-label="Notifications">
          <Bell className="h-5 w-5 text-foreground/70" />
          <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
            7
          </span>
        </button>
        <button aria-label="Theme">
          <Moon className="h-5 w-5 text-foreground/70" />
        </button>
        <button aria-label="Settings">
          <SettingsIcon className="h-5 w-5 text-foreground/70" />
        </button>
      </div>
    </header>
  );
}

function Heartbeat() {
  return (
    <svg width="100" height="22" viewBox="0 0 100 22" className="text-emerald-500">
      <polyline
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        points="0,11 14,11 18,4 24,18 30,11 50,11 54,2 60,20 66,11 100,11"
      />
    </svg>
  );
}
