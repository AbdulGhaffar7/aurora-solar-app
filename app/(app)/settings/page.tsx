"use client";
import * as React from "react";
import { auroraData } from "@/lib/data";
import { Card, CardHeader, Toggle, Select, Button } from "@/components/ui";
import { I } from "@/components/icons";

const THRESHOLD_DESC: Record<string, string> = {
  Low: "Only critical events. Fewer notifications.",
  Medium: "Recommended balance for most accounts.",
  High: "Catch every drift. More notifications.",
};

const channelDesc = (c: string): string => {
  if (c === "Email") return "Daily digest + critical alerts";
  if (c === "SMS") return "High-severity events only";
  return "Real-time in the dashboard";
};

const channelIcon = (c: string): React.ReactNode => {
  if (c === "Email") return <I.Mail size={15} />;
  if (c === "SMS") return <I.Phone size={15} />;
  return <I.Bell size={15} />;
};

export default function SettingsPage() {
  const { settingsOptions } = auroraData;
  const [threshold, setThreshold] = React.useState<string>(settingsOptions.alertThresholds[1]);
  const [timezone, setTimezone] = React.useState<string>(settingsOptions.timezones[3]);
  const [channels, setChannels] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      settingsOptions.notificationPreferences.map((c) => [c, c !== "SMS"])
    )
  );

  const toggleChannel = (c: string) =>
    setChannels((s) => ({ ...s, [c]: !s[c] }));

  return (
    <div className="page" style={{ maxWidth: 820 }}>
      <Card>
        <CardHeader
          eyebrow="Alert thresholds"
          title="Sensitivity level"
          subtitle="Choose how sensitive Aurora should be when raising alerts."
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${settingsOptions.alertThresholds.length}, 1fr)`,
            gap: 10,
          }}
        >
          {settingsOptions.alertThresholds.map((level) => {
            const active = threshold === level;
            return (
              <button
                key={level}
                onClick={() => setThreshold(level)}
                type="button"
                style={{
                  textAlign: "left",
                  padding: "14px 16px",
                  background: active
                    ? "linear-gradient(135deg, rgba(59,130,246,0.16), rgba(34,211,238,0.04))"
                    : "var(--surface)",
                  border: `1px solid ${active ? "rgba(59,130,246,0.35)" : "var(--border)"}`,
                  borderRadius: 14,
                  color: "#fff",
                  cursor: "pointer",
                  transition: "all 140ms",
                  boxShadow: active ? "inset 0 0 0 1px rgba(59,130,246,0.15)" : "none",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 6,
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 500 }}>{level}</span>
                  {active && <I.Check size={14} style={{ color: "var(--accent-2)" }} />}
                </div>
                <div style={{ fontSize: 12, color: "var(--text-2)" }}>
                  {THRESHOLD_DESC[level] ?? ""}
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      <Card>
        <CardHeader
          eyebrow="Notifications"
          title="Delivery channels"
          subtitle="Pick how you want to receive alerts."
        />
        <div>
          {settingsOptions.notificationPreferences.map((c) => (
            <div key={c} className="setting-row">
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: "var(--surface-hi)",
                  border: "1px solid var(--border)",
                  color: "var(--text-1)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {channelIcon(c)}
              </div>
              <div className="meta">
                <div className="name">{c}</div>
                <div className="desc">{channelDesc(c)}</div>
              </div>
              <Toggle on={!!channels[c]} onChange={() => toggleChannel(c)} />
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardHeader
          eyebrow="Locale"
          title="Timezone"
          subtitle="Used for daily reports and the timestamps in alerts."
        />
        <div className="field">
          <Select value={timezone} onChange={setTimezone} options={settingsOptions.timezones} />
        </div>
      </Card>

      <div
        className="card"
        style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 12 }}
      >
        <I.Check size={16} style={{ color: "var(--success)" }} />
        <span style={{ fontSize: 13, color: "var(--text-2)" }}>
          Changes are saved automatically.
        </span>
        <div style={{ flex: 1 }} />
        <Button variant="primary" icon={<I.Check size={14} />}>
          Done
        </Button>
      </div>
    </div>
  );
}
