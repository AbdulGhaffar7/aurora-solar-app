import raw from "@/data.json";
import type { AlertSeverity, AuroraData, BadgeTone } from "./types";

// data.json is bundled at build time, so this cast is the one place we
// trust the shape — if data.json drifts from AuroraData, downstream code
// will fail to typecheck and we'll catch it well before runtime.
export const auroraData = raw as AuroraData;

// Category palette ported from the prototype. Keyed by the literal category
// names that appear in data.json's categoryBreakdown / monthComparison.
export const CATEGORY_COLOR: Record<string, string> = {
  Lighting: "#fbbf24",
  HVAC: "#3b82f6",
  Equipment: "#22d3ee",
  Other: "#a78bfa",
};

// Severity uses the same tone palette as Badge — typed by AlertSeverity so
// callers get a non-undefined tone back (no `as BadgeTone` cast needed).
export const SEVERITY_TONE: Record<AlertSeverity, BadgeTone> = {
  red: "danger",
  yellow: "warning",
  green: "success",
};

export const SEVERITY_LABEL: Record<AlertSeverity, string> = {
  red: "High",
  yellow: "Medium",
  green: "Low",
};
