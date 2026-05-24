"use client";
import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AuroraMark } from "./AuroraMark";
import { I } from "./icons";
import { auroraData } from "@/lib/data";

const NAV = [
  { href: "/", label: "Dashboard", Icon: I.Dashboard, match: (p: string) => p === "/" },
  { href: "/breakdown", label: "Breakdown", Icon: I.Analytics, match: (p: string) => p.startsWith("/breakdown") },
  { href: "/alerts", label: "Alerts", Icon: I.Alert, match: (p: string) => p.startsWith("/alerts") },
  { href: "/settings", label: "Settings", Icon: I.Settings, match: (p: string) => p.startsWith("/settings") },
];

export const Sidebar = ({ onNavigate }: { onNavigate?: () => void }) => {
  const pathname = usePathname() || "/";
  const openAlerts = auroraData.alerts.filter((a) => a.status === "Open").length;

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <AuroraMark size={32} />
        <span className="brand-name">
          Aurora<span style={{ color: "var(--accent-2)" }}>.</span>
        </span>
      </div>

      <nav className="nav-section">
        <div className="sidebar-section-label">Monitor</div>
        {NAV.map((item) => {
          const active = item.match(pathname);
          const showBadge = item.href === "/alerts" && openAlerts > 0;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`nav-item ${active ? "active" : ""}`}
              title={item.label}
            >
              <item.Icon size={18} />
              <span className="label">{item.label}</span>
              {showBadge && <span className="badge-mini">{openAlerts}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-foot">
        <div className="energy-mini-card">
          <div className="label">This month</div>
          <div className="value">{auroraData.summary.totalKwh.toLocaleString()} kWh</div>
          <div className="pct" style={{ color: "var(--text-2)" }}>
            Total consumption
          </div>
        </div>
      </div>
    </aside>
  );
};
