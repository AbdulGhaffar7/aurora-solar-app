import raw from "@/data.json";
import type { AuroraData } from "./types";

export const auroraData = raw as AuroraData;

// Category palette ported from prototype
export const CATEGORY_COLOR: Record<string, string> = {
  Lighting: "#fbbf24",
  HVAC: "#3b82f6",
  Equipment: "#22d3ee",
  Other: "#a78bfa",
};

export const SEVERITY_TONE: Record<string, "danger" | "warning" | "success"> = {
  red: "danger",
  yellow: "warning",
  green: "success",
};

export const SEVERITY_LABEL: Record<string, string> = {
  red: "High",
  yellow: "Medium",
  green: "Low",
};
