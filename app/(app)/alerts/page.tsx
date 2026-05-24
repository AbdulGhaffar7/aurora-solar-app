"use client";
import * as React from "react";
import { auroraData, SEVERITY_LABEL, SEVERITY_TONE } from "@/lib/data";
import { Card, CardHeader, Badge } from "@/components/ui";
import { I } from "@/components/icons";
import type { BadgeTone } from "@/components/ui";

type SeverityFilter = "all" | "red" | "yellow" | "green";
type StatusFilter = "all" | "open" | "resolved";

const DeviceIcon = ({ name }: { name: string }) => {
  const n = name.toLowerCase();
  if (n.includes("hvac") || n.includes("chiller")) return <I.Thermometer size={12} />;
  if (n.includes("lighting")) return <I.Lightbulb size={12} />;
  if (n.includes("equipment")) return <I.Plug size={12} />;
  if (n.includes("inverter")) return <I.Sun size={12} />;
  return <I.Bolt size={12} />;
};

const Chip = ({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button className={`chip ${active ? "active" : ""}`} onClick={onClick} type="button">
    {children}
  </button>
);

const AlertTile = ({
  title,
  value,
  tone,
  icon,
}: {
  title: string;
  value: number;
  tone: "warning" | "danger" | "success" | "info";
  icon: React.ReactNode;
}) => {
  const colorMap = { warning: "#fbbf24", danger: "#f87171", success: "#34d399", info: "#22d3ee" };
  const color = colorMap[tone];
  return (
    <Card>
      <div className="stat-row">
        <div className="card-eyebrow">{title}</div>
        <div
          className="stat-icon"
          style={{
            background: `color-mix(in oklab, ${color} 18%, transparent)`,
            borderColor: `color-mix(in oklab, ${color} 30%, transparent)`,
            color,
          }}
        >
          {icon}
        </div>
      </div>
      <div style={{ marginTop: 14, fontFamily: "var(--font-geist-mono)", fontSize: 30, fontWeight: 500 }}>
        {value}
      </div>
    </Card>
  );
};

export default function AlertsPage() {
  const { alerts } = auroraData;
  const [filter, setFilter] = React.useState<SeverityFilter>("all");
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<StatusFilter>("all");

  const filtered = React.useMemo(
    () =>
      alerts.filter((a) => {
        if (filter !== "all" && a.severity !== filter) return false;
        if (status !== "all" && a.status.toLowerCase() !== status) return false;
        if (query && !`${a.device} ${a.message}`.toLowerCase().includes(query.toLowerCase()))
          return false;
        return true;
      }),
    [alerts, filter, status, query]
  );

  const counts = React.useMemo(
    () => ({
      all: alerts.length,
      red: alerts.filter((a) => a.severity === "red").length,
      yellow: alerts.filter((a) => a.severity === "yellow").length,
      green: alerts.filter((a) => a.severity === "green").length,
      open: alerts.filter((a) => a.status === "Open").length,
      resolved: alerts.filter((a) => a.status === "Resolved").length,
    }),
    [alerts]
  );

  return (
    <div className="page">
      <div className="grid-stats">
        <AlertTile title="Total alerts" value={counts.all} tone="info" icon={<I.Bell size={18} />} />
        <AlertTile title="Open" value={counts.open} tone="warning" icon={<I.Alert size={18} />} />
        <AlertTile title="Resolved" value={counts.resolved} tone="success" icon={<I.Check size={18} />} />
        <AlertTile title="High severity" value={counts.red} tone="danger" icon={<I.Bolt size={18} />} />
      </div>

      <Card>
        <CardHeader
          eyebrow="Smart monitoring"
          title="Alerts feed"
          subtitle={`${filtered.length} of ${alerts.length} alerts`}
          right={
            <div className="topbar-search" style={{ maxWidth: 260 }}>
              <I.Search size={14} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search device or message"
              />
            </div>
          }
        />

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
          <span
            style={{
              fontSize: 11,
              color: "var(--text-3)",
              textTransform: "uppercase",
              letterSpacing: "0.10em",
              alignSelf: "center",
              marginRight: 4,
            }}
          >
            Severity
          </span>
          <Chip active={filter === "all"} onClick={() => setFilter("all")}>
            All <span className="dim">{counts.all}</span>
          </Chip>
          <Chip active={filter === "red"} onClick={() => setFilter("red")}>
            <span className="badge danger" style={{ padding: "1px 6px", fontSize: 10 }}>
              High
            </span>
            <span className="dim">{counts.red}</span>
          </Chip>
          <Chip active={filter === "yellow"} onClick={() => setFilter("yellow")}>
            <span className="badge warning" style={{ padding: "1px 6px", fontSize: 10 }}>
              Med
            </span>
            <span className="dim">{counts.yellow}</span>
          </Chip>
          <Chip active={filter === "green"} onClick={() => setFilter("green")}>
            <span className="badge success" style={{ padding: "1px 6px", fontSize: 10 }}>
              Low
            </span>
            <span className="dim">{counts.green}</span>
          </Chip>
          <div
            style={{
              width: 1,
              height: 24,
              background: "var(--border)",
              alignSelf: "center",
              margin: "0 4px",
            }}
          />
          <span
            style={{
              fontSize: 11,
              color: "var(--text-3)",
              textTransform: "uppercase",
              letterSpacing: "0.10em",
              alignSelf: "center",
              marginRight: 4,
            }}
          >
            Status
          </span>
          <Chip active={status === "all"} onClick={() => setStatus("all")}>
            All
          </Chip>
          <Chip active={status === "open"} onClick={() => setStatus("open")}>
            Open <span className="dim">{counts.open}</span>
          </Chip>
          <Chip active={status === "resolved"} onClick={() => setStatus("resolved")}>
            Resolved <span className="dim">{counts.resolved}</span>
          </Chip>
        </div>

        <div style={{ overflowX: "auto", margin: "0 -22px", borderTop: "1px solid var(--border)" }}>
          <table className="table">
            <thead>
              <tr>
                <th style={{ width: 130 }}>Date</th>
                <th style={{ width: 100 }}>Severity</th>
                <th>Device</th>
                <th>Message</th>
                <th style={{ width: 130 }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a, i) => (
                <tr key={`${a.date}-${i}`}>
                  <td className="col-mono">{a.date}</td>
                  <td>
                    <Badge tone={SEVERITY_TONE[a.severity] as BadgeTone} dot>
                      {SEVERITY_LABEL[a.severity]}
                    </Badge>
                  </td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: 6,
                          background: "var(--surface-hi)",
                          border: "1px solid var(--border)",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--text-1)",
                        }}
                      >
                        <DeviceIcon name={a.device} />
                      </span>
                      <span style={{ fontWeight: 500 }}>{a.device}</span>
                    </div>
                  </td>
                  <td className="muted">{a.message}</td>
                  <td>
                    {a.status === "Open" ? (
                      <Badge tone="warning" dot>
                        Open
                      </Badge>
                    ) : (
                      <Badge tone="muted" dot>
                        Resolved
                      </Badge>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    style={{
                      textAlign: "center",
                      color: "var(--text-3)",
                      padding: "32px 0",
                      fontStyle: "italic",
                    }}
                  >
                    No alerts match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
