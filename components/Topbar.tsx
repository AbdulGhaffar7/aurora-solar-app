"use client";
import * as React from "react";
import { usePathname } from "next/navigation";
import { I } from "./icons";
import { IconButton } from "./ui";

const PAGE_META: Record<string, { title: string; crumb: string }> = {
  "/": { title: "Energy Overview", crumb: "Home / Dashboard" },
  "/breakdown": { title: "Breakdown & Analytics", crumb: "Home / Breakdown" },
  "/alerts": { title: "Alerts & Monitoring", crumb: "Home / Alerts" },
  "/settings": { title: "Settings", crumb: "Home / Settings" },
};

export const Topbar = ({ onMenuClick }: { onMenuClick: () => void }) => {
  const pathname = usePathname() || "/";
  const meta = PAGE_META[pathname] ?? PAGE_META["/"];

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
    </header>
  );
};
