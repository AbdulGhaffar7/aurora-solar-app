// Pure server component — the alerts table is read-only with no client state.
import * as React from "react";
import { auroraData, SEVERITY_LABEL, SEVERITY_TONE } from "@/lib/data";
import { Card, CardHeader, Badge } from "@/components/ui";
import { I } from "@/components/icons";

const DeviceIcon = ({ name }: { name: string }) => {
  const n = name.toLowerCase();
  if (n.includes("hvac") || n.includes("chiller")) return <I.Thermometer size={12} />;
  if (n.includes("lighting")) return <I.Lightbulb size={12} />;
  if (n.includes("equipment")) return <I.Plug size={12} />;
  if (n.includes("inverter")) return <I.Sun size={12} />;
  return <I.Bolt size={12} />;
};

export default function AlertsPage() {
  const { alerts } = auroraData;

  return (
    <div className="page">
      <Card>
        <CardHeader
          eyebrow="Smart monitoring"
          title="Alerts feed"
          subtitle={`${alerts.length} alerts`}
        />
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
              {alerts.map((a, i) => (
                <tr key={`${a.date}-${i}`}>
                  <td className="col-mono">{a.date}</td>
                  <td>
                    <Badge tone={SEVERITY_TONE[a.severity]} dot>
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
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
