"use client";
import * as React from "react";
import {
  Area,
  AreaChart as ReAreaChart,
  Bar,
  BarChart as ReBarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const TOOLTIP_STYLE: React.CSSProperties = {
  background: "rgba(15, 19, 28, 0.96)",
  border: "1px solid rgba(255,255,255,0.10)",
  borderRadius: 10,
  padding: "10px 12px",
  fontSize: 12,
  boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
  backdropFilter: "blur(8px)",
};
const TOOLTIP_LABEL: React.CSSProperties = {
  color: "var(--text-3)",
  fontSize: 11,
  marginBottom: 6,
  fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
};
const TOOLTIP_ITEM: React.CSSProperties = {
  color: "var(--text-1)",
  fontFamily: "var(--font-geist-sans), ui-sans-serif, sans-serif",
};

// ---------- Area chart ----------
interface AreaPoint {
  label: string;
  value: number;
}
export const AreaChart = ({
  data,
  color = "#3b82f6",
  height = 240,
  yUnit = "",
}: {
  data: AreaPoint[];
  color?: string;
  height?: number;
  yUnit?: string;
}) => {
  // Strip non-alphanumerics from useId so the result is a valid SVG
  // url(#…) reference. Each chart instance needs its own gradient id —
  // reusing one across charts causes Safari to render the wrong fill.
  const gradId = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ReAreaChart data={data} margin={{ top: 16, right: 16, left: 0, bottom: 6 }}>
          <defs>
            <linearGradient id={`a-${gradId}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.45} />
              <stop offset="60%" stopColor={color} stopOpacity={0.1} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="3 4" vertical={false} />
          <XAxis
            dataKey="label"
            stroke="var(--text-3)"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--text-3)", fontFamily: "var(--font-geist-mono)", fontSize: 10 }}
            interval="preserveStartEnd"
            minTickGap={24}
          />
          <YAxis
            stroke="var(--text-3)"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--text-3)", fontFamily: "var(--font-geist-mono)", fontSize: 10 }}
            tickFormatter={(v) => `${v}${yUnit ? " " + yUnit : ""}`}
            width={56}
          />
          <Tooltip
            contentStyle={TOOLTIP_STYLE}
            labelStyle={TOOLTIP_LABEL}
            itemStyle={TOOLTIP_ITEM}
            cursor={{ stroke: "rgba(255,255,255,0.18)", strokeDasharray: "3 3" }}
            formatter={(value: number) => [`${value}${yUnit ? " " + yUnit : ""}`, "Consumption"]}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={1.8}
            fill={`url(#a-${gradId})`}
            activeDot={{ r: 4, fill: color, stroke: "#0a0d14", strokeWidth: 1.4 }}
            isAnimationActive
            animationDuration={700}
          />
        </ReAreaChart>
      </ResponsiveContainer>
    </div>
  );
};

// ---------- Grouped bar chart ----------
export interface GroupedBarRow {
  label: string;
  [series: string]: string | number;
}
export const GroupedBarChart = ({
  data,
  series,
  height = 240,
}: {
  data: GroupedBarRow[];
  series: { key: string; name: string; color: string }[];
  height?: number;
}) => (
  <div style={{ width: "100%", height }}>
    <ResponsiveContainer width="100%" height="100%">
      <ReBarChart data={data} margin={{ top: 16, right: 16, left: 0, bottom: 6 }} barGap={6}>
        <defs>
          {series.map((s) => (
            <linearGradient key={s.key} id={`b-${s.key}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={s.color} stopOpacity={1} />
              <stop offset="100%" stopColor={s.color} stopOpacity={0.35} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="3 4" vertical={false} />
        <XAxis
          dataKey="label"
          stroke="var(--text-3)"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "var(--text-3)", fontSize: 11 }}
        />
        <YAxis
          stroke="var(--text-3)"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "var(--text-3)", fontFamily: "var(--font-geist-mono)", fontSize: 10 }}
          width={56}
        />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          labelStyle={TOOLTIP_LABEL}
          itemStyle={TOOLTIP_ITEM}
          cursor={{ fill: "rgba(255,255,255,0.03)" }}
          formatter={(value: number) => value.toLocaleString()}
        />
        {series.map((s) => (
          <Bar
            key={s.key}
            dataKey={s.key}
            name={s.name}
            fill={`url(#b-${s.key})`}
            radius={[4, 4, 0, 0]}
            isAnimationActive
            animationDuration={700}
          />
        ))}
      </ReBarChart>
    </ResponsiveContainer>
  </div>
);

// ---------- Donut / pie chart ----------
export interface DonutSlice {
  name: string;
  value: number;
  color: string;
}
export const DonutChart = ({
  data,
  size = 220,
  thickness = 24,
  centerLabel,
  centerSub,
}: {
  data: DonutSlice[];
  size?: number;
  thickness?: number;
  centerLabel?: React.ReactNode;
  centerSub?: React.ReactNode;
}) => {
  const [hovered, setHovered] = React.useState<number | null>(null);
  const r = (size - thickness) / 2;
  return (
    <div style={{ position: "relative", width: size, height: size, margin: "0 auto" }}>
      <PieChart width={size} height={size}>
        <Pie
          data={data}
          dataKey="value"
          innerRadius={r - thickness / 2}
          outerRadius={r + thickness / 2}
          paddingAngle={1}
          stroke="none"
          isAnimationActive
          animationDuration={700}
          onMouseEnter={(_, i) => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
        >
          {data.map((d, i) => (
            <Cell
              key={d.name}
              fill={d.color}
              style={{
                filter: hovered === i ? `drop-shadow(0 0 8px ${d.color})` : "none",
                transition: "filter 140ms",
                cursor: "pointer",
              }}
            />
          ))}
        </Pie>
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          labelStyle={TOOLTIP_LABEL}
          itemStyle={TOOLTIP_ITEM}
          formatter={(value: number, name: string) => [`${value.toLocaleString()} kWh`, name]}
        />
      </PieChart>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          pointerEvents: "none",
        }}
      >
        <div style={{ fontFamily: "var(--font-geist-mono)", fontSize: 28, fontWeight: 500 }}>
          {hovered !== null ? data[hovered].value.toLocaleString() : centerLabel}
        </div>
        <div
          style={{
            fontSize: 11,
            color: "var(--text-2)",
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            marginTop: 4,
          }}
        >
          {hovered !== null ? data[hovered].name : centerSub}
        </div>
      </div>
    </div>
  );
};

export const LegendItem = ({
  color,
  label,
  value,
}: {
  color: string;
  label: string;
  value?: string;
}) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
    <span
      style={{
        width: 10,
        height: 10,
        borderRadius: 3,
        background: color,
        boxShadow: `0 0 8px ${color}`,
      }}
    />
    <span style={{ color: "var(--text-2)", fontSize: 12 }}>{label}</span>
    {value && (
      <span
        style={{
          color: "var(--text-0)",
          fontFamily: "var(--font-geist-mono)",
          fontSize: 12,
        }}
      >
        {value}
      </span>
    )}
  </span>
);
