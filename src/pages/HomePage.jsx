"use client";
import { useState, useEffect, useCallback } from "react";
import { lazy, Suspense } from "react";
import { trips } from "@/lib/trip-data";
import { Header } from "@/components/header";
import { DestinationHero } from "@/components/destination-hero";
import { TimelinePanel } from "@/components/timeline-panel";
import { MapPin, Navigation, Sparkles, Clock, Route } from "lucide-react";

const TravelMap = lazy(() => import("@/components/travel-map").then((mod) => ({ default: mod.TravelMap })));

const MapFallback = () => (
      <div className="h-full w-full bg-gradient-to-br from-secondary to-muted flex items-center justify-center rounded-2xl">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center">
            <MapPin className="w-6 h-6 text-indigo-500 animate-bounce" />
          </div>
          <p className="text-sm font-medium text-muted-foreground">Loading map...</p>
        </div>
      </div>
);
export default function TravelItinerary() {
  const [activeTrip, setActiveTrip] = useState(trips[0]);
  const [activeDay, setActiveDay] = useState(1);
  const [isDarkMode, setIsDarkMode] = useState(false);
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);
  const handleTripChange = useCallback((tripId) => {
    const trip = trips.find((t) => t.id === tripId);
    if (trip) {
      setActiveTrip(trip);
      setActiveDay(1);
    }
  }, []);
  const handleDayChange = useCallback((day) => {
    setActiveDay(day);
  }, []);
  const handleToggleDarkMode = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, []);
  return <div className="min-h-screen flex flex-col bg-background">
      <Header
    trips={trips}
    activeTrip={activeTrip.id}
    onTripChange={handleTripChange}
    isDarkMode={isDarkMode}
    onToggleDarkMode={handleToggleDarkMode}
  />

      {
    /* Hero Section with Destination Photos */
  }
      <DestinationHero
    trip={activeTrip}
    activeDay={activeDay}
    onDayChange={handleDayChange}
  />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        {
    /* Section Header */
  }
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 flex-shrink-0">
              <Navigation className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-1">Daily Itinerary</h2>
              <p className="text-muted-foreground">
                Explore each day of your journey with detailed activities and experiences
              </p>
            </div>
          </div>
          
          {
    /* Trip Stats Summary */
  }
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{activeTrip.days} days</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-2 text-muted-foreground">
              <Route className="w-4 h-4" />
              <span>{activeTrip.distance}</span>
            </div>
          </div>
        </div>

        {
    /* Main Content Grid */
  }
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {
    /* Timeline - Takes 2 columns on large screens */
  }
          <div className="xl:col-span-2 order-2 xl:order-1">
            <TimelinePanel
    trip={activeTrip}
    activeDay={activeDay}
    onDayClick={handleDayChange}
  />
          </div>

          {
    /* Map - Takes 1 column, sticky on scroll */
  }
          <div className="xl:col-span-1 order-1 xl:order-2">
            <div className="xl:sticky xl:top-24 space-y-6">
              {
    /* Map Card */
  }
              <div className="bg-card rounded-3xl border border-border/50 overflow-hidden shadow-xl">
                {
    /* Map header */
  }
                <div className="px-5 py-4 border-b border-border/50 bg-gradient-to-r from-secondary/50 to-transparent">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-indigo-500" />
                      </div>
                      <div>
                        <span className="font-semibold text-sm text-foreground">Route Map</span>
                        <p className="text-xs text-muted-foreground">Interactive journey view</p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground bg-secondary px-3 py-1.5 rounded-full font-medium">
                      {activeTrip.cities} stops
                    </span>
                  </div>
                </div>
                <div className="h-[320px] lg:h-[380px]">
                  <Suspense fallback={<MapFallback />}>
                    <TravelMap
      trip={activeTrip}
      activeDay={activeDay}
      onMarkerClick={handleDayChange}
      isDarkMode={isDarkMode}
    />
                  </Suspense>
                </div>
              </div>
              
              {
    /* Legend Card */
  }
              <div className="bg-card rounded-2xl border border-border/50 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-indigo-500" />
                  <p className="text-sm font-semibold text-foreground">Map Legend</p>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/30">
                    <div className="w-4 h-4 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/50" />
                    <span className="text-sm font-medium text-foreground">Current location</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30">
                    <div className="w-4 h-4 rounded-full bg-emerald-500" />
                    <span className="text-sm font-medium text-foreground">Completed stops</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary">
                    <div className="w-4 h-4 rounded-full bg-muted-foreground/30" />
                    <span className="text-sm font-medium text-foreground">Upcoming stops</span>
                  </div>
                </div>
              </div>

              {
    /* Quick Info Card */
  }
              <div className="bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl p-5 text-white">
                <h3 className="font-semibold mb-2">Pro Tip</h3>
                <p className="text-sm text-white/90 leading-relaxed">
                  Click on any day in the timeline or marker on the map to see detailed activities and experiences for that day.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {
    /* Footer */
  }
      <footer className="border-t border-border/50 bg-card py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
                <Navigation className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-serif text-lg font-semibold text-foreground">Wanderplan</p>
                <p className="text-xs text-muted-foreground">Your journey, perfectly planned</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Made with care for adventurers everywhere
            </p>
          </div>
        </div>
      </footer>
    </div>;
}
