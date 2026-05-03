import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/dashboard/TopBar";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { KpiCards } from "@/components/dashboard/KpiCards";
import { AttackFlow } from "@/components/dashboard/AttackFlow";
import { AICopilot } from "@/components/dashboard/AICopilot";
import { SystemHealth } from "@/components/dashboard/SystemHealth";
import { AttackTimeline } from "@/components/dashboard/AttackTimeline";
import { ThreatDistribution } from "@/components/dashboard/ThreatDistribution";
import { RiskChart } from "@/components/dashboard/RiskChart";
import { ExecutiveSummary } from "@/components/dashboard/ExecutiveSummary";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-bg opacity-10" />

      <div className="relative z-10 flex h-screen">
        <Sidebar />

        <div className="flex flex-1 flex-col overflow-hidden">
          <TopBar />

          <main className="flex-1 overflow-auto p-4">
            <div className="mb-4">
              <KpiCards />
            </div>

            <div className="mb-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
              <AttackFlow />
              <AICopilot />
            </div>

            <div className="grid gap-4 lg:grid-cols-[1fr_1fr_1.4fr]">
              <div className="flex flex-col gap-4">
                <SystemHealth />
              </div>
              <div className="flex flex-col gap-4">
                <AttackTimeline />
              </div>
              <div className="flex flex-col gap-4">
                <ThreatDistribution />
                <RiskChart />
              </div>
            </div>

            <div className="mt-4">
              <ExecutiveSummary />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
