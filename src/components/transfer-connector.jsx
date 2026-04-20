"use client";
import { Plane, Ship, Bus, Train, ArrowRight } from "lucide-react";
export function TransferConnector({
  from,
  to,
  method,
  duration,
  color,
  isActive,
  isCompleted
}) {
  const getTransferIcon = () => {
    const lower = method.toLowerCase();
    if (lower.includes("ferry") || lower.includes("boat")) return Ship;
    if (lower.includes("train")) return Train;
    if (lower.includes("flight") || lower.includes("fly")) return Plane;
    if (lower.includes("bus") || lower.includes("coach")) return Bus;
    return ArrowRight;
  };
  const Icon = getTransferIcon();
  return <div
    className={`flex items-center gap-4 px-4 py-3 rounded-xl border transition-all duration-300 ${isCompleted ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50" : isActive ? "bg-card border-current shadow-md" : "bg-secondary/50 border-border/50"}`}
    style={{ borderColor: isActive ? `${color}40` : void 0 }}
  >
      {
    /* Icon */
  }
      <div
    className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${isCompleted ? "bg-emerald-100 dark:bg-emerald-900/50" : isActive ? "bg-opacity-10" : "bg-muted"}`}
    style={{ backgroundColor: isActive ? `${color}15` : void 0 }}
  >
        <Icon
    className="w-5 h-5"
    style={{ color: isCompleted ? "#10b981" : isActive ? color : "var(--muted-foreground)" }}
  />
      </div>

      {
    /* Text */
  }
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground">
          {method} to{" "}
          <span style={{ color: isCompleted ? "#10b981" : isActive ? color : void 0 }}>
            {to}
          </span>
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          {duration} from {from}
        </p>
      </div>

      {
    /* Duration badge */
  }
      <div
    className={`px-2.5 py-1 rounded-full text-xs font-medium ${isCompleted ? "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400" : isActive ? "text-white" : "bg-muted text-muted-foreground"}`}
    style={{ backgroundColor: isActive ? color : void 0 }}
  >
        {duration}
      </div>
    </div>;
}
