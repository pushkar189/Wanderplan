"use client";
import { destinationColors } from "@/lib/trip-data";
import { Calendar, MapPin, Navigation, Plane, Globe } from "lucide-react";
export function TripOverview({ trip, activeDay }) {
  const progressPercent = activeDay / trip.days * 100;
  const currentDay = trip.itinerary.find((d) => d.day === activeDay);
  const currentColor = currentDay ? destinationColors[currentDay.city] || "#6366f1" : "#6366f1";
  return <div className="relative overflow-hidden bg-gradient-to-br from-card via-card to-secondary/30 rounded-3xl border border-border/50 p-6 sm:p-8 shadow-xl">
      {
    /* Decorative background elements */
  }
      <div
    className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
    style={{ background: `radial-gradient(circle, ${currentColor}, transparent)` }}
  />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none" />
      
      <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        {
    /* Trip Info */
  }
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <div
    className="w-10 h-10 rounded-xl flex items-center justify-center"
    style={{ backgroundColor: `${currentColor}20` }}
  >
              <Plane className="w-5 h-5" style={{ color: currentColor }} />
            </div>
            <span
    className="text-sm font-semibold px-3 py-1 rounded-full"
    style={{ backgroundColor: `${currentColor}15`, color: currentColor }}
  >
              {trip.tagline}
            </span>
          </div>
          
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance mb-2">
            {trip.name}
          </h1>
          
          {currentDay && <p className="text-muted-foreground flex items-center gap-2 text-lg">
              <span className="font-semibold" style={{ color: currentColor }}>
                {currentDay.dayName}, {currentDay.date}
              </span>
              <span className="text-muted-foreground/50">in</span>
              <span className="font-semibold">{currentDay.city}</span>
              <span className="text-2xl">{currentDay.emoji}</span>
            </p>}
        </div>

        {
    /* Stats Grid */
  }
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-3 bg-background/80 backdrop-blur rounded-2xl px-5 py-4 border border-border/50 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{trip.days}</p>
              <p className="text-xs text-muted-foreground font-medium">Days</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-background/80 backdrop-blur rounded-2xl px-5 py-4 border border-border/50 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-rose-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{trip.cities}</p>
              <p className="text-xs text-muted-foreground font-medium">Cities</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-background/80 backdrop-blur rounded-2xl px-5 py-4 border border-border/50 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center">
              <Globe className="w-6 h-6 text-indigo-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{trip.countries}</p>
              <p className="text-xs text-muted-foreground font-medium">{trip.countries === 1 ? "Country" : "Countries"}</p>
            </div>
          </div>
        </div>
      </div>

      {
    /* Progress Section */
  }
      <div className="relative mt-8 pt-6 border-t border-border/50">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <Navigation className="w-5 h-5" style={{ color: currentColor }} />
            <span className="text-sm font-semibold text-foreground">Journey Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <span
    className="text-sm font-bold px-3 py-1 rounded-full"
    style={{ backgroundColor: `${currentColor}15`, color: currentColor }}
  >
              Day {activeDay}
            </span>
            <span className="text-sm text-muted-foreground">of {trip.days}</span>
          </div>
        </div>
        
        <div className="relative h-3 bg-secondary rounded-full overflow-hidden">
          {
    /* Background track with milestone markers */
  }
          <div className="absolute inset-0 flex justify-between items-center px-1">
            {trip.itinerary.filter((d) => d.highlight).map((day) => <div
    key={day.day}
    className="w-1.5 h-1.5 rounded-full bg-muted-foreground/20 z-10"
    style={{ marginLeft: `${(day.day - 1) / (trip.days - 1) * 100}%` }}
  />)}
          </div>
          
          {
    /* Progress fill */
  }
          <div
    className="h-full rounded-full transition-all duration-700 ease-out relative"
    style={{
      width: `${progressPercent}%`,
      background: `linear-gradient(90deg, ${currentColor}, #8b5cf6)`
    }}
  >
            {
    /* Animated shimmer */
  }
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
          </div>
        </div>
        
        {
    /* Distance traveled */
  }
        <div className="flex justify-between items-center mt-3 text-xs text-muted-foreground">
          <span>Start</span>
          <span className="font-semibold text-foreground">{trip.distance} total</span>
          <span>Finish</span>
        </div>
      </div>
    </div>;
}
