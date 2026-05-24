"use client";
import * as React from "react";
import Link from "next/link";
import { auroraData, SEVERITY_LABEL, SEVERITY_TONE } from "@/lib/data";
import { Badge, type BadgeTone } from "./ui";
import { I } from "./icons";

const MAX = 5;

export const NotificationsPopover = ({
  open,
  onClose,
  anchorRef,
}: {
  open: boolean;
  onClose: () => void;
  anchorRef: React.RefObject<HTMLElement>;
}) => {
  const popRef = React.useRef<HTMLDivElement>(null);

  // Close on click outside or Escape
  React.useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (popRef.current?.contains(t)) return;
      if (anchorRef.current?.contains(t)) return;
      onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, anchorRef]);

  if (!open) return null;

  // Most recent first by date
  const recent = [...auroraData.alerts]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, MAX);
  const remaining = Math.max(0, auroraData.alerts.length - MAX);

  return (
    <div
      ref={popRef}
      role="dialog"
      aria-label="Recent alerts"
      style={{
        position: "absolute",
        top: "calc(100% + 8px)",
        right: 0,
        width: 360,
        maxWidth: "calc(100vw - 24px)",
        background: "rgba(15, 19, 28, 0.98)",
        border: "1px solid var(--border-hi)",
        borderRadius: 14,
        boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        zIndex: 60,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "12px 14px",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>Recent alerts</div>
          <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>
            Latest {recent.length} of {auroraData.alerts.length}
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            background: "transparent",
            border: "none",
            color: "var(--text-3)",
            fontSize: 16,
            padding: 4,
            cursor: "pointer",
            lineHeight: 1,
          }}
        >
          ✕
        </button>
      </div>

      <div style={{ maxHeight: 360, overflowY: "auto" }}>
        {recent.map((a, i) => (
          <Link
            key={`${a.date}-${i}`}
            href="/alerts"
            onClick={onClose}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              padding: "12px 14px",
              borderBottom: "1px solid var(--border)",
              textDecoration: "none",
              transition: "background 120ms",
            }}
            className="notif-row"
          >
            <Badge tone={SEVERITY_TONE[a.severity] as BadgeTone} dot>
              {SEVERITY_LABEL[a.severity]}
            </Badge>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, color: "#fff", fontWeight: 500 }}>{a.device}</div>
              <div
                style={{
                  fontSize: 12,
                  color: "var(--text-2)",
                  marginTop: 2,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {a.message}
              </div>
              <div
                className="mono"
                style={{ fontSize: 10, color: "var(--text-3)", marginTop: 4 }}
              >
                {a.date}
                {a.status === "Open" && (
                  <span style={{ marginLeft: 8, color: "var(--warning)" }}>● Open</span>
                )}
              </div>
            </div>
          </Link>
        ))}
        {recent.length === 0 && (
          <div style={{ padding: 24, textAlign: "center", color: "var(--text-3)", fontSize: 13 }}>
            No alerts to show.
          </div>
        )}
      </div>

      <Link
        href="/alerts"
        onClick={onClose}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          padding: "12px 14px",
          fontSize: 13,
          fontWeight: 500,
          color: "var(--accent-2)",
          background: "var(--surface)",
          textDecoration: "none",
          transition: "background 120ms",
        }}
      >
        {remaining > 0 ? `Load more (${remaining}) — view all alerts` : "View all alerts"}
        <I.ArrowDown size={12} style={{ transform: "rotate(-90deg)" }} />
      </Link>
    </div>
  );
};
