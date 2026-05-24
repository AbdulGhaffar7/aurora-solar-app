"use client";
import * as React from "react";
import { usePathname } from "next/navigation";
import { I } from "./icons";
import { IconButton } from "./ui";
import { NotificationsPopover } from "./NotificationsPopover";
import { auroraData } from "@/lib/data";

const PAGE_META: Record<string, { title: string; crumb: string }> = {
  "/": { title: "Energy Overview", crumb: "Home / Dashboard" },
  "/breakdown": { title: "Breakdown & Analytics", crumb: "Home / Breakdown" },
  "/alerts": { title: "Alerts & Monitoring", crumb: "Home / Alerts" },
  "/settings": { title: "Settings", crumb: "Home / Settings" },
};

export const Topbar = ({ onMenuClick }: { onMenuClick: () => void }) => {
  const pathname = usePathname() || "/";
  const meta = PAGE_META[pathname] ?? PAGE_META["/"];

  const [notifOpen, setNotifOpen] = React.useState(false);
  const bellWrapRef = React.useRef<HTMLDivElement>(null);
  const hasOpen = auroraData.alerts.some((a) => a.status === "Open");

  return (
    <header className="topbar">
      <IconButton onClick={onMenuClick} title="Toggle menu">
        <I.Menu size={18} />
      </IconButton>
      <div>
        <h1>{meta.title}</h1>
        <div className="crumb">{meta.crumb}</div>
      </div>
      <div style={{ flex: 1 }} />
      <div className="topbar-actions">
        <div ref={bellWrapRef} style={{ position: "relative" }}>
          <IconButton
            title="Notifications"
            aria-haspopup="dialog"
            aria-expanded={notifOpen}
            onClick={() => setNotifOpen((v) => !v)}
          >
            <I.Bell size={17} />
            {hasOpen && <span className="dot" />}
          </IconButton>
          <NotificationsPopover
            open={notifOpen}
            onClose={() => setNotifOpen(false)}
            anchorRef={bellWrapRef}
          />
        </div>
        <div
          className="row"
          style={{ gap: 8, paddingLeft: 8, borderLeft: "1px solid var(--border)", marginLeft: 4 }}
        >
          <div className="avatar">JM</div>
          <div className="user-meta" style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
            <span style={{ fontSize: 13, fontWeight: 500 }}>Jordan Marsh</span>
            <span style={{ fontSize: 11, color: "var(--text-3)" }}>Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
};
