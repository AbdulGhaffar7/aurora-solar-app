export type AlertSeverity = "red" | "yellow" | "green";
export type AlertStatus = "Open" | "Resolved";

// Visual tone applied to Badge / icon tiles. Lives here (not in components)
// so data-layer modules like SEVERITY_TONE can reference it without pulling
// in a client component file.
export type BadgeTone = "muted" | "success" | "warning" | "danger" | "info";

export interface Summary {
  totalKwh: number;
  monthlyCost: number;
  peakHour: string;
  carbonOffsetKg: number;
}

export interface DailyPoint {
  day: string;
  kwh: number;
}

export interface CategoryPoint {
  category: string;
  kwh: number;
}

export interface MonthComparisonPoint {
  category: string;
  thisMonth: number;
  lastMonth: number;
}

export interface AlertRow {
  date: string;
  severity: AlertSeverity;
  device: string;
  message: string;
  status: AlertStatus;
}

export interface SettingsOptions {
  alertThresholds: string[];
  notificationPreferences: string[];
  timezones: string[];
}

export interface AuroraData {
  summary: Summary;
  dailyConsumption: DailyPoint[];
  categoryBreakdown: CategoryPoint[];
  monthComparison: MonthComparisonPoint[];
  alerts: AlertRow[];
  settingsOptions: SettingsOptions;
}
