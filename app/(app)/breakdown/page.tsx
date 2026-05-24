"use client";
import * as React from "react";
import { auroraData, CATEGORY_COLOR } from "@/lib/data";
import { Card, CardHeader, Sparkline } from "@/components/ui";
import { I } from "@/components/icons";
import { DonutChart, GroupedBarChart, LegendItem, type GroupedBarRow } from "@/components/charts";

const KPI = ({
  title,
  value,
  unit,
  tone,
  sub,
}: {
  title: string;
  value: string;
  unit?: string;
  tone?: "up" | "down";
  sub?: string;
}) => (
  <Card>
    <div className="card-eyebrow">{title}</div>
    <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 8 }}>
      <div
        style={{
          fontFamily: "var(--font-geist-mono)",
          fontSize: 28,
          fontWeight: 500,
          color: tone === "down" ? "var(--danger)" : tone === "up" ? "var(--success)" : "#fff",
        }}
      >
        {value}
      </div>
      {unit && <div style={{ color: "var(--text-2)", fontSize: 14 }}>{unit}</div>}
    </div>
    {sub && <div className="muted" style={{ fontSize: 12, marginTop: 6 }}>{sub}</div>}
  </Card>
);

export default function BreakdownPage() {
  const { categoryBreakdown, monthComparison, summary } = auroraData;

  const totalCategory = categoryBreakdown.reduce((a, c) => a + c.kwh, 0);
  const donutData = categoryBreakdown.map((c) => ({
    name: c.category,
    value: c.kwh,
    pct: Math.round((c.kwh / totalCategory) * 100),
    color: CATEGORY_COLOR[c.category] ?? "#3b82f6",
  }));

  const lastMonthTotal = monthComparison.reduce((a, c) => a + c.lastMonth, 0);
  const thisMonthTotal = monthComparison.reduce((a, c) => a + c.thisMonth, 0);
  const monthDelta = thisMonthTotal - lastMonthTotal;
  const monthDeltaPct = ((monthDelta / lastMonthTotal) * 100).toFixed(1);

  const barData: GroupedBarRow[] = monthComparison.map((m) => ({
    label: m.category,
    lastMonth: m.lastMonth,
    thisMonth: m.thisMonth,
  }));

  return (
    <div className="page">
      <div className="grid-stats">
        <KPI
          title="This month"
          value={thisMonthTotal.toLocaleString()}
          unit="kWh"
          sub="Across all categories"
        />
        <KPI
          title="Last month"
          value={lastMonthTotal.toLocaleString()}
          unit="kWh"
          sub="Comparison baseline"
        />
        <KPI
          title="Change"
          value={`${monthDelta > 0 ? "+" : ""}${monthDeltaPct}%`}
          tone={monthDelta > 0 ? "down" : "up"}
          sub={`${monthDelta > 0 ? "Up " : "Down "}${Math.abs(monthDelta).toLocaleString()} kWh`}
        />
        <KPI
          title="Carbon offset"
          value={summary.carbonOffsetKg.toLocaleString()}
          unit="kg CO₂"
          sub="Avoided emissions"
        />
      </div>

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
            height={240}
          />
          <div style={{ display: "flex", gap: 18, marginTop: 8, fontSize: 12, flexWrap: "wrap" }}>
            <LegendItem color="#475569" label="Last month" value={`${lastMonthTotal.toLocaleString()} kWh`} />
            <LegendItem color="#3b82f6" label="This month" value={`${thisMonthTotal.toLocaleString()} kWh`} />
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

      <Card>
        <CardHeader eyebrow="Category detail" title="This month vs last month" />
        <div style={{ margin: "0 -22px", borderTop: "1px solid var(--border)", overflowX: "auto" }}>
          <table className="table">
            <thead>
              <tr>
                <th>Category</th>
                <th style={{ textAlign: "right" }}>Last month (kWh)</th>
                <th style={{ textAlign: "right" }}>This month (kWh)</th>
                <th style={{ textAlign: "right" }}>Change</th>
                <th style={{ textAlign: "right", width: 100 }}>Trend</th>
              </tr>
            </thead>
            <tbody>
              {monthComparison.map((m) => {
                const delta = m.thisMonth - m.lastMonth;
                const pct = ((delta / m.lastMonth) * 100).toFixed(1);
                const up = delta > 0;
                return (
                  <tr key={m.category}>
                    <td>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                        <span
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: 3,
                            background: CATEGORY_COLOR[m.category],
                            boxShadow: `0 0 8px ${CATEGORY_COLOR[m.category]}`,
                          }}
                        />
                        <strong style={{ fontWeight: 500 }}>{m.category}</strong>
                      </span>
                    </td>
                    <td className="col-mono" style={{ textAlign: "right" }}>
                      {m.lastMonth.toLocaleString()}
                    </td>
                    <td className="col-mono" style={{ textAlign: "right", color: "#fff" }}>
                      {m.thisMonth.toLocaleString()}
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <span className={`stat-delta ${up ? "down" : "up"}`}>
                        {up ? <I.ArrowUp size={11} /> : <I.ArrowDown size={11} />}
                        {`${up ? "+" : ""}${pct}%`}
                      </span>
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <Sparkline
                        data={[m.lastMonth, m.thisMonth]}
                        color={up ? "#f87171" : "#34d399"}
                        width={80}
                        height={28}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
