"use client";
import { useEffect, useState } from "react";

import { destinationColors } from "@/lib/trip-data";
import { Calendar, MapPin, Globe, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
const destinationImages = {
  bali: [
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80",
    "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=1200&q=80",
    "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=1200&q=80",
    "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=1200&q=80"
  ],
  europe: [
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200&q=80",
    "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1200&q=80",
    "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1200&q=80",
    "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=1200&q=80"
  ]
};
export function DestinationHero({ trip, activeDay, onDayChange }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = destinationImages[trip.id] || destinationImages.bali;
  const currentDay = trip.itinerary.find((d) => d.day === activeDay);
  const currentColor = currentDay ? destinationColors[currentDay.city] || "#6366f1" : "#6366f1";
  const progressPercent = activeDay / trip.days * 100;
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5e3);
    return () => clearInterval(interval);
  }, [images.length]);
  const goToPreviousImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };
  const goToNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };
  return <section className="relative w-full">
      {
    /* Hero Image Gallery */
  }
      <div className="relative h-[420px] sm:h-[480px] lg:h-[540px] overflow-hidden">
        {
    /* Background Images with Crossfade */
  }
        {images.map((src, index) => <div
    key={src}
    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? "opacity-100" : "opacity-0"}`}
  >
            <img
    src={src}
    alt={`${trip.name} destination`}
    className="absolute inset-0 w-full h-full object-cover"
  />
          </div>)}
        
        {
    /* Gradient Overlays */
  }
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
        
        {
    /* Content */
  }
        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8">
            {
    /* Trip Badge */
  }
            <div className="flex items-center gap-3 mb-4">
              <span
    className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full backdrop-blur-md"
    style={{
      backgroundColor: `${currentColor}20`,
      color: currentColor,
      border: `1px solid ${currentColor}30`
    }}
  >
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: currentColor }} />
                {trip.tagline}
              </span>
            </div>
            
            {
    /* Title */
  }
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance max-w-2xl">
              {trip.name}
            </h1>
            
            {
    /* Current Day Info */
  }
            {currentDay && <div className="flex items-center gap-2 text-lg text-foreground/80 mb-6">
                <span className="font-medium">{currentDay.dayName}, {currentDay.date}</span>
                <span className="text-muted-foreground">in</span>
                <span className="font-semibold" style={{ color: currentColor }}>{currentDay.city}</span>
                <span className="text-2xl ml-1">{currentDay.emoji}</span>
              </div>}
            
            {
    /* Stats */
  }
            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-foreground/10 backdrop-blur-sm flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground">{trip.days}</p>
                  <p className="text-xs text-muted-foreground">Days</p>
                </div>
              </div>
              
              <div className="w-px h-10 bg-border" />
              
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-foreground/10 backdrop-blur-sm flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground">{trip.cities}</p>
                  <p className="text-xs text-muted-foreground">Cities</p>
                </div>
              </div>
              
              <div className="w-px h-10 bg-border" />
              
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-foreground/10 backdrop-blur-sm flex items-center justify-center">
                  <Globe className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground">{trip.countries}</p>
                  <p className="text-xs text-muted-foreground">{trip.countries === 1 ? "Country" : "Countries"}</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {
    /* Side Navigation Arrows */
  }
        <button
    onClick={goToPreviousImage}
    className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-background/75 backdrop-blur-md flex items-center justify-center border border-border/50 hover:bg-background transition-all duration-200 shadow-lg"
    aria-label="Previous image"
  >
          <ChevronLeft className="w-5 h-5 text-foreground" />
        </button>

        <button
    onClick={goToNextImage}
    className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-background/75 backdrop-blur-md flex items-center justify-center border border-border/50 hover:bg-background transition-all duration-200 shadow-lg"
    aria-label="Next image"
  >
          <ChevronRight className="w-5 h-5 text-foreground" />
        </button>

      </div>

      {
    /* Bottom Control Rail */
  }
      <div className="relative -mt-8 sm:-mt-10 z-20">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 flex flex-col items-center gap-3">
          {
    /* Image Dots */
  }
          <div className="flex items-center gap-2 bg-card/90 backdrop-blur-xl rounded-full px-3 py-2 border border-border/50 shadow-lg">
            {images.map((_, index) => <button
    key={index}
    onClick={() => setCurrentImageIndex(index)}
    className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentImageIndex ? "w-6 bg-foreground" : "bg-foreground/30 hover:bg-foreground/50"}`}
    aria-label={`Go to image ${index + 1}`}
  />)}
          </div>

          {
    /* Quick jump */
  }
          <div className="w-full bg-card/92 backdrop-blur-xl rounded-2xl border border-border/50 shadow-xl p-3 sm:p-4">
            <div className="flex items-center gap-3 overflow-x-auto custom-scrollbar pb-1">
              <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">Quick jump:</span>
              <div className="flex items-center gap-2">
                {trip.itinerary.slice(0, 7).map((day) => {
    const dayColor = destinationColors[day.city] || "#6366f1";
    const isActive = activeDay === day.day;
    const isCompleted = activeDay > day.day;
    return <button
      key={day.day}
      onClick={() => onDayChange(day.day)}
      className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${isActive ? "text-white shadow-lg" : isCompleted ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400" : "bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground"}`}
      style={isActive ? { backgroundColor: dayColor } : {}}
    >
                      <span>{day.emoji}</span>
                      <span>{day.city}</span>
                      {isActive && <ArrowRight className="w-4 h-4 ml-1" />}
                    </button>;
  })}
                {trip.itinerary.length > 7 && <span className="text-sm text-muted-foreground px-2">
                    +{trip.itinerary.length - 7} more
                  </span>}
              </div>
            </div>
          </div>

          {
    /* Journey Progress */
  }
          <div className="w-full bg-card/92 backdrop-blur-xl rounded-2xl border border-border/50 shadow-xl p-3 sm:p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Journey Progress</span>
              <span className="text-sm text-muted-foreground">
                Day <span className="font-semibold text-foreground">{activeDay}</span> of {trip.days}
              </span>
            </div>
            <div className="relative h-2 bg-foreground/10 rounded-full overflow-hidden">
              <div
    className="h-full rounded-full transition-all duration-700 ease-out"
    style={{
      width: `${progressPercent}%`,
      background: `linear-gradient(90deg, ${currentColor}, #8b5cf6)`
    }}
  />
            </div>
          </div>
        </div>
      </div>
    </section>;
}
