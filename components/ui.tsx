"use client";
import * as React from "react";
import type { BadgeTone } from "@/lib/types";

export type { BadgeTone };

export const Card = ({
  children,
  className = "",
  glow = false,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & { glow?: boolean }) => (
  <div className={`card ${glow ? "card-glow" : ""} ${className}`} {...rest}>
    {children}
  </div>
);

export const CardHeader = ({
  title,
  subtitle,
  eyebrow,
  right,
}: {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  eyebrow?: React.ReactNode;
  right?: React.ReactNode;
}) => (
  <div className="card-header">
    <div>
      {eyebrow && <div className="card-eyebrow">{eyebrow}</div>}
      {title && <h3 className="card-title">{title}</h3>}
      {subtitle && (
        <p className="card-subtitle" style={{ marginTop: 4 }}>
          {subtitle}
        </p>
      )}
    </div>
    {right && <div className="row">{right}</div>}
  </div>
);

export const Badge = ({
  children,
  tone = "muted",
  dot = false,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  dot?: boolean;
}) => (
  <span className={`badge ${tone}`}>
    {dot && <span className="dot" />}
    {children}
  </span>
);

export const Button = ({
  children,
  variant = "default",
  icon = null,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "primary" | "ghost";
  icon?: React.ReactNode;
}) => (
  <button className={`btn ${variant === "default" ? "" : variant}`} {...rest}>
    {icon}
    {children}
  </button>
);

export const IconButton = ({
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button className="icon-btn" {...rest}>
    {children}
  </button>
);

export const Toggle = ({
  on,
  onChange,
  "aria-label": ariaLabel,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  "aria-label"?: string;
}) => (
  // Real <button> so it picks up native focus + Space/Enter activation.
  // The visual is the .toggle/.toggle.on CSS — appearance:none keeps the
  // browser from drawing button chrome over it.
  <button
    type="button"
    className={`toggle ${on ? "on" : ""}`}
    onClick={() => onChange(!on)}
    role="switch"
    aria-checked={on}
    aria-label={ariaLabel}
    style={{ appearance: "none", padding: 0 }}
  />
);

export const Select = ({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) => (
  <select
    className="select"
    value={value}
    onChange={(e) => onChange(e.target.value)}
  >
    {options.map((o) => (
      <option key={o} value={o}>
        {o}
      </option>
    ))}
  </select>
);

// Mini area sparkline used in stat cards / detail tables
export const Sparkline = ({
  data,
  color = "var(--accent)",
  width = 110,
  height = 28,
}: {
  data: number[];
  color?: string;
  width?: number;
  height?: number;
}) => {
  // useId returns something like ":r1:" — SVG element ids can't contain
  // colons in url(#…) references, so we strip them for a safe fragment.
  const gradId = `spk-${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  if (data.length === 0) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const r = max - min || 1;
  const stepX = data.length > 1 ? width / (data.length - 1) : 0;
  const pts = data.map(
    (v, i) => [i * stepX, height - ((v - min) / r) * (height - 4) - 2] as const,
  );
  const d = pts
    .map(
      (p, i) => (i === 0 ? "M" : "L") + p[0].toFixed(1) + "," + p[1].toFixed(1),
    )
    .join(" ");
  const area = d + ` L${width},${height} L0,${height} Z`;
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="stat-spark"
    >
      <defs>
        <linearGradient id={gradId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.45" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gradId})`} />
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
