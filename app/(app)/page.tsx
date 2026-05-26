// Pure server component — no hooks, no event handlers. Renders client
// components (Card, AreaChart, etc.) without becoming one itself.
import * as React from "react";
import { auroraData } from "@/lib/data";
import { Card, CardHeader, Badge } from "@/components/ui";
import { I } from "@/components/icons";
import { AreaChart, LegendItem } from "@/components/charts";

const StatCard = ({
  eyebrow,
  value,
  unit,
  icon,
  iconTone = "",
}: {
  eyebrow: string;
  value: React.ReactNode;
  unit?: string;
  icon: React.ReactNode;
  iconTone?: "" | "solar" | "battery" | "grid";
}) => (
  <Card>
    <div className="stat-row">
      <div className="card-eyebrow">{eyebrow}</div>
      <div className={`stat-icon ${iconTone}`}>{icon}</div>
    </div>
    {/* Centered value block so each card reads balanced regardless of how
        wide the number is. */}
    <div
      style={{
        marginTop: 14,
        display: "flex",
        justifyContent: "center",
        alignItems: "baseline",
        gap: 2,
      }}
    >
      <div className="stat-value" style={{ textAlign: "center" }}>
        {value}
        {unit && <span className="stat-unit">{unit}</span>}
      </div>
    </div>
  </Card>
);

export default function DashboardPage() {
  const { summary, dailyConsumption } = auroraData;
  const kwhSeries = dailyConsumption.map((d) => d.kwh);
  const avg = Math.round(kwhSeries.reduce((a, b) => a + b, 0) / kwhSeries.length);
  const peak = Math.max(...kwhSeries);
  const low = Math.min(...kwhSeries);

  const areaData = dailyConsumption.map((d) => ({ label: d.day, value: d.kwh }));

  return (
    <div className="page">
      <div className="grid-stats">
        <StatCard
          eyebrow="Total · this month"
          value={summary.totalKwh.toLocaleString()}
          unit=" kWh"
          icon={<I.Bolt size={18} />}
        />
        <StatCard
          eyebrow="Monthly cost"
          value={
            "$" +
            summary.monthlyCost.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })
          }
          icon={<I.Credit size={18} />}
        />
        <StatCard
          eyebrow="Peak hour"
          value={summary.peakHour}
          icon={<I.Sun size={18} />}
          iconTone="solar"
        />
        <StatCard
          eyebrow="Carbon offset"
          value={summary.carbonOffsetKg.toLocaleString()}
          unit=" kg CO₂"
          icon={<I.Leaf size={18} />}
          iconTone="battery"
        />
      </div>

      <Card glow>
        <CardHeader
          eyebrow="May 2026"
          title="30-day energy consumption"
          subtitle="Daily totals in kWh"
          right={<Badge tone="info">{kwhSeries.length} days</Badge>}
        />
        <div style={{ display: "flex", gap: 18, marginBottom: 12, fontSize: 12, flexWrap: "wrap" }}>
          <LegendItem color="#3b82f6" label="Consumption" value={`${avg} kWh avg/day`} />
          <span style={{ color: "var(--text-3)", fontSize: 12 }}>
            Peak <span className="mono" style={{ color: "#fff" }}>{peak} kWh</span>
          </span>
          <span style={{ color: "var(--text-3)", fontSize: 12 }}>
            Low <span className="mono" style={{ color: "#fff" }}>{low} kWh</span>
          </span>
        </div>
        <AreaChart data={areaData} color="#3b82f6" height={240} yUnit="kWh" />
      </Card>
    </div>
  );
}
