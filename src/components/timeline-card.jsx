"use client";
import { useState } from "react";
import {
  ChevronDown,
  Star,
  Coffee,
  Utensils,
  UtensilsCrossed,
  Euro,
  Check,
  Sparkles,
  Sun,
  Sunset,
  Moon,
  ChevronRight
} from "lucide-react";
import { Link } from "react-router-dom";
export function TimelineCard({ day, tripId, isActive, isCompleted, onClick, color }) {
  const [showOptional, setShowOptional] = useState(false);
  const includedExperiences = day.experiences.filter((e) => e.type === "included");
  const optionalExperiences = day.experiences.filter((e) => e.type === "optional");
  return <div
    onClick={onClick}
    className={`relative cursor-pointer transition-all duration-500 ${isActive ? "scale-[1.01]" : "hover:-translate-y-0.5"}`}
  >
      <div className="flex gap-5 sm:gap-6">
        {
    /* Left side - Timeline node */
  }
        <div className="flex flex-col items-center flex-shrink-0">
          {
    /* Day Badge */
  }
          <div
    className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex flex-col items-center justify-center border-2 transition-all duration-500 ${isCompleted ? "bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/30" : isActive ? "bg-card shadow-2xl" : "bg-card border-border text-muted-foreground hover:border-border/80"}`}
    style={{
      borderColor: isActive ? color : isCompleted ? void 0 : void 0,
      boxShadow: isActive ? `0 12px 40px ${color}25` : void 0
    }}
  >
            {isCompleted ? <Check className="w-7 h-7 sm:w-8 sm:h-8" /> : <>
                <span
    className="text-xl sm:text-2xl font-bold leading-none"
    style={{ color: isActive ? color : void 0 }}
  >
                  {day.day}
                </span>
                <span
    className="text-[10px] font-semibold uppercase tracking-wider mt-0.5 opacity-70"
    style={{ color: isActive ? color : void 0 }}
  >
                  {day.dayName.slice(0, 3)}
                </span>
              </>}
            
            {
    /* Active indicator */
  }
            {isActive && <>
                <div
    className="absolute inset-0 rounded-2xl animate-pulse opacity-10"
    style={{ backgroundColor: color }}
  />
                <div
    className="absolute -inset-1 rounded-2xl opacity-20 blur-sm"
    style={{ backgroundColor: color }}
  />
              </>}
          </div>
          
          {
    /* Date */
  }
          <div className="mt-2 text-center">
            <p className="text-xs font-medium text-muted-foreground">{day.date}</p>
          </div>
        </div>

        {
    /* Right side - Card */
  }
        <div
    className={`flex-1 rounded-2xl sm:rounded-3xl border-2 transition-all duration-500 overflow-hidden ${isActive ? "bg-card shadow-2xl" : isCompleted ? "bg-card/50 border-emerald-200 dark:border-emerald-900" : "bg-card border-border hover:shadow-lg hover:border-border/80"}`}
    style={{
      borderColor: isActive ? color : void 0
    }}
  >
          {
    /* Color accent bar */
  }
          <div
    className={`h-1 w-full transition-all duration-300 ${isActive || isCompleted ? "" : "opacity-0"}`}
    style={{ backgroundColor: isCompleted ? "#10b981" : color }}
  />
          
          <div className="p-4 sm:p-6">
            {
    /* Header */
  }
            <div className="flex items-start justify-between gap-3 mb-4 sm:mb-5">
              <div className="flex items-center gap-3 sm:gap-4">
                <div
    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0"
    style={{ backgroundColor: `${color}12` }}
  >
                  {day.emoji}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-foreground">{day.city}</h3>
                    {day.highlight && <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" style={{ color }} />}
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                    {day.description}
                  </p>
                </div>
              </div>

              {
    /* Highlight badge */
  }
              {day.highlight && <div
    className="hidden sm:flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-full flex-shrink-0"
    style={{ backgroundColor: `${color}12`, color }}
  >
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>Highlight</span>
                </div>}
            </div>

            {
    /* Activities Grid */
  }
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mb-4 sm:mb-5">
              {day.activities.morning && <div className="flex items-start gap-3 bg-gradient-to-br from-amber-50 to-orange-50/50 dark:from-amber-950/40 dark:to-orange-950/20 rounded-xl p-3 sm:p-4 border border-amber-100/50 dark:border-amber-900/30">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center flex-shrink-0">
                    <Sun className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wide">Morning</span>
                    <p className="text-sm text-foreground leading-snug mt-0.5">{day.activities.morning}</p>
                  </div>
                </div>}
              {day.activities.afternoon && <div className="flex items-start gap-3 bg-gradient-to-br from-orange-50 to-rose-50/50 dark:from-orange-950/40 dark:to-rose-950/20 rounded-xl p-3 sm:p-4 border border-orange-100/50 dark:border-orange-900/30">
                  <div className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-900/50 flex items-center justify-center flex-shrink-0">
                    <Sunset className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wide">Afternoon</span>
                    <p className="text-sm text-foreground leading-snug mt-0.5">{day.activities.afternoon}</p>
                  </div>
                </div>}
              {day.activities.evening && <div className="flex items-start gap-3 bg-gradient-to-br from-indigo-50 to-violet-50/50 dark:from-indigo-950/40 dark:to-violet-950/20 rounded-xl p-3 sm:p-4 border border-indigo-100/50 dark:border-indigo-900/30">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center flex-shrink-0">
                    <Moon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">Evening</span>
                    <p className="text-sm text-foreground leading-snug mt-0.5">{day.activities.evening}</p>
                  </div>
                </div>}
            </div>

            {
    /* Highlight Callout */
  }
            {day.highlight && day.highlightText && <div
    className="rounded-xl p-4 mb-4 sm:mb-5 flex items-center gap-3 border"
    style={{ backgroundColor: `${color}06`, borderColor: `${color}15` }}
  >
                <div
    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
    style={{ backgroundColor: `${color}12` }}
  >
                  <Sparkles className="w-4 h-4" style={{ color }} />
                </div>
                <p className="text-sm font-medium text-foreground leading-snug">
                  {day.highlightText}
                </p>
              </div>}

            {
    /* Included Experiences */
  }
            {includedExperiences.length > 0 && <div className="flex flex-wrap gap-2 mb-4 sm:mb-5">
                {includedExperiences.map((exp, i) => <span
    key={i}
    className="inline-flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 text-xs font-medium px-3 py-1.5 rounded-full border border-emerald-200/50 dark:border-emerald-800/50"
  >
                    <Check className="w-3 h-3" />
                    {exp.name}
                  </span>)}
              </div>}

            {
    /* Footer */
  }
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 sm:pt-5 border-t border-border/50">
              {
    /* Meals */
  }
              <div className="flex items-center gap-4 sm:gap-5">
                <div
    className={`flex items-center gap-1.5 transition-colors ${day.meals.breakfast ? "text-amber-500" : "text-muted-foreground/30"}`}
  >
                  <Coffee className="w-4 h-4" />
                  <span className="text-xs font-medium hidden sm:inline">Breakfast</span>
                </div>
                <div
    className={`flex items-center gap-1.5 transition-colors ${day.meals.lunch ? "text-orange-500" : "text-muted-foreground/30"}`}
  >
                  <Utensils className="w-4 h-4" />
                  <span className="text-xs font-medium hidden sm:inline">Lunch</span>
                </div>
                <div
    className={`flex items-center gap-1.5 transition-colors ${day.meals.dinner ? "text-indigo-500" : "text-muted-foreground/30"}`}
  >
                  <UtensilsCrossed className="w-4 h-4" />
                  <span className="text-xs font-medium hidden sm:inline">Dinner</span>
                </div>
              </div>

              {
    /* Actions */
  }
              <div className="flex items-center gap-2">
                {
    /* Optional Toggle */
  }
                {optionalExperiences.length > 0 && <button
    onClick={(e) => {
      e.stopPropagation();
      setShowOptional(!showOptional);
    }}
    className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors bg-violet-50 dark:bg-violet-950/30 px-3 py-1.5 rounded-full"
  >
                    <span>{optionalExperiences.length} Optional</span>
                    <ChevronDown
    className={`w-3.5 h-3.5 transition-transform duration-200 ${showOptional ? "rotate-180" : ""}`}
  />
                  </button>}

                {
    /* View Details Link */
  }
                <Link
    to={`/trip/${tripId}/day/${day.day}`}
    onClick={(e) => e.stopPropagation()}
    className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white transition-all hover:brightness-110 hover:scale-105 px-4 py-1.5 rounded-full"
    style={{ backgroundColor: color, boxShadow: `0 4px 14px 0 ${color}40` }}
  >
                  <span>Details</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {
    /* Optional Experiences */
  }
            {showOptional && optionalExperiences.length > 0 && <div
    className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-border/50 space-y-2 animate-in slide-in-from-top-2 duration-200"
    onClick={(e) => e.stopPropagation()}
  >
                <p className="text-xs font-bold text-violet-600 dark:text-violet-400 uppercase tracking-wide mb-3">
                  Optional Add-ons
                </p>
                {optionalExperiences.map((exp, i) => <div
    key={i}
    className="flex items-center justify-between bg-gradient-to-r from-violet-50 to-purple-50/50 dark:from-violet-950/30 dark:to-purple-950/20 rounded-xl px-4 py-3 border border-violet-100/50 dark:border-violet-900/30"
  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center">
                        <ChevronRight className="w-4 h-4 text-violet-500" />
                      </div>
                      <div>
                        <span className="text-sm font-medium text-foreground">{exp.name}</span>
                        {exp.category && <span className="text-xs text-muted-foreground ml-2">{exp.category}</span>}
                      </div>
                    </div>
                    {exp.price && <span className="flex items-center text-sm font-semibold text-violet-600 dark:text-violet-400 bg-white dark:bg-card px-3 py-1.5 rounded-lg border border-violet-200/50 dark:border-violet-800/50">
                        <Euro className="w-3.5 h-3.5 mr-0.5" />
                        {exp.price}
                      </span>}
                  </div>)}
              </div>}
          </div>
        </div>
      </div>
    </div>;
}
