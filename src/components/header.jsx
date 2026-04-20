"use client";
import { Compass, Moon, Sun, ChevronDown } from "lucide-react";
import { useState } from "react";
export function Header({
  trips,
  activeTrip,
  onTripChange,
  isDarkMode,
  onToggleDarkMode
}) {
  const [showDropdown, setShowDropdown] = useState(false);
  const currentTrip = trips.find((t) => t.id === activeTrip);
  return <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {
    /* Logo */
  }
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Compass className="w-5 h-5 text-white" />
          </div>
          <div className="hidden sm:block">
            <span className="font-serif text-xl font-bold text-foreground">Wanderplan</span>
          </div>
        </div>

        {
    /* Trip Selector - Dropdown Style */
  }
        <div className="relative">
          <button
    onClick={() => setShowDropdown(!showDropdown)}
    className="flex items-center gap-3 px-4 py-2.5 bg-secondary/80 hover:bg-secondary rounded-xl border border-border/50 transition-all duration-200"
  >
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-foreground">{currentTrip?.shortName}</span>
              <span className="text-xs text-muted-foreground hidden sm:inline">
                {currentTrip?.days} days
              </span>
            </div>
            <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${showDropdown ? "rotate-180" : ""}`} />
          </button>

          {showDropdown && <>
              <div
    className="fixed inset-0 z-40"
    onClick={() => setShowDropdown(false)}
  />
              <div className="absolute top-full mt-2 right-0 w-64 bg-card rounded-xl border border-border shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-2">
                  <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Select Trip
                  </p>
                  {trips.map((trip) => <button
    key={trip.id}
    onClick={() => {
      onTripChange(trip.id);
      setShowDropdown(false);
    }}
    className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-left transition-colors ${activeTrip === trip.id ? "bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400" : "hover:bg-secondary text-foreground"}`}
  >
                      <div>
                        <p className="font-medium text-sm">{trip.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {trip.cities} cities &middot; {trip.countries} {trip.countries === 1 ? "country" : "countries"}
                        </p>
                      </div>
                      {activeTrip === trip.id && <div className="w-2 h-2 rounded-full bg-indigo-500" />}
                    </button>)}
                </div>
              </div>
            </>}
        </div>

        {
    /* Theme Toggle */
  }
        <button
    onClick={onToggleDarkMode}
    className="w-10 h-10 rounded-xl bg-secondary/80 hover:bg-secondary flex items-center justify-center transition-all duration-200 border border-border/50"
    aria-label="Toggle dark mode"
  >
          {isDarkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-indigo-500" />}
        </button>
      </div>
    </header>;
}
