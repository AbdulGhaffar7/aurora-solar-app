// Pure server component — all interactivity lives inside the chart
// components, which are themselves "use client".
import * as React from "react";
import { auroraData, CATEGORY_COLOR } from "@/lib/data";
import { Card, CardHeader } from "@/components/ui";
import { DonutChart, GroupedBarChart, LegendItem, type GroupedBarRow } from "@/components/charts";

export default function BreakdownPage() {
  const { categoryBreakdown, monthComparison } = auroraData;

  const totalCategory = categoryBreakdown.reduce((a, c) => a + c.kwh, 0);
  const donutData = categoryBreakdown.map((c) => ({
    name: c.category,
    value: c.kwh,
    pct: Math.round((c.kwh / totalCategory) * 100),
    color: CATEGORY_COLOR[c.category] ?? "#3b82f6",
  }));

  const lastMonthTotal = monthComparison.reduce((a, c) => a + c.lastMonth, 0);
  const thisMonthTotal = monthComparison.reduce((a, c) => a + c.thisMonth, 0);

  const barData: GroupedBarRow[] = monthComparison.map((m) => ({
    label: m.category,
    lastMonth: m.lastMonth,
    thisMonth: m.thisMonth,
  }));

  return (
    <div className="page">
      <div className="grid-main">
        <Card glow>
          <CardHeader
            eyebrow="This month vs last"
            title="Consumption by category"
            subtitle="Side-by-side comparison · kWh"
          />
          <GroupedBarChart
            data={barData}
            series={[
              { key: "lastMonth", name: "Last month", color: "#475569" },
              { key: "thisMonth", name: "This month", color: "#3b82f6" },
            ]}
            height={260}
          />
          <div style={{ display: "flex", gap: 18, marginTop: 8, fontSize: 12, flexWrap: "wrap" }}>
            <LegendItem
              color="#475569"
              label="Last month"
              value={`${lastMonthTotal.toLocaleString()} kWh`}
            />
            <LegendItem
              color="#3b82f6"
              label="This month"
              value={`${thisMonthTotal.toLocaleString()} kWh`}
            />
          </div>
        </Card>

        <Card>
          <CardHeader eyebrow="Where the energy goes" title="Category share" />
          <DonutChart
            data={donutData.map((d) => ({ name: d.name, value: d.value, color: d.color }))}
            size={200}
            thickness={26}
            centerLabel={totalCategory.toLocaleString()}
            centerSub="kWh total"
          />
          <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
            {donutData.map((b) => (
              <div key={b.name} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    background: b.color,
                    boxShadow: `0 0 8px ${b.color}`,
                  }}
                />
                <span style={{ flex: 1, fontSize: 13 }}>{b.name}</span>
                <span className="mono" style={{ fontSize: 12, color: "var(--text-2)" }}>
                  {b.pct}%
                </span>
                <span
                  className="mono"
                  style={{ fontSize: 12, color: "var(--text-3)", width: 90, textAlign: "right" }}
                >
                  {b.value.toLocaleString()} kWh
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
