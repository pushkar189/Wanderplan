import { Link, useParams, Navigate } from "react-router-dom";
import { trips, destinationColors } from "@/lib/trip-data";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Sun,
  Sunset,
  Moon,
  Coffee,
  Utensils,
  UtensilsCrossed,
  CheckCircle2,
  Plane,
  Train,
  Ship,
  Bus,
  Sparkles,
  ChevronRight
} from "lucide-react";
const getTransferIcon = (method) => {
  const m = method.toLowerCase();
  if (m.includes("flight") || m.includes("plane")) return Plane;
  if (m.includes("train")) return Train;
  if (m.includes("ferry") || m.includes("boat")) return Ship;
  return Bus;
};
export default function DayDetailsPage() {
  const params = useParams();
  const trip = trips.find((t) => t.id === params.tripId);
  if (!trip) return <Navigate to="/404" />;
  const dayNumber = parseInt(params.day, 10);
  const day = trip.itinerary.find((d) => d.day === dayNumber);
  if (!day) return <Navigate to="/404" />;
  const color = destinationColors[day.city] || "#6366f1";
  const includedExperiences = day.experiences.filter((e) => e.type === "included");
  const optionalExperiences = day.experiences.filter((e) => e.type === "optional");
  return <div className="min-h-screen bg-background pb-20 selection:bg-indigo-500/30">
      {
    /* Dynamic Background Top Layer */
  }
      <div
    className="absolute top-0 left-0 right-0 h-[400px] opacity-20 pointer-events-none fade-out-bottom"
    style={{
      background: `radial-gradient(ellipse at top, ${color}40, transparent 70%)`
    }}
  />

      {
    /* Header */
  }
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link
    to="/"
    className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
  >
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center group-hover:bg-secondary/80 transition-colors">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            </div>
            <span>Back to Itinerary</span>
          </Link>

          <div className="flex items-center gap-2 text-sm font-semibold truncate">
            <span className="hidden sm:inline text-muted-foreground truncate">{trip.name}</span>
            <ChevronRight className="w-4 h-4 text-muted-foreground hidden sm:block" />
            <span>Day {day.day}</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 animate-in slide-in-from-bottom-4 fade-in duration-700">
        {
    /* Day Hero Identity */
  }
        <div className="flex flex-col md:flex-row gap-6 md:gap-10 md:items-center mb-16 relative">
          {
    /* Large Emoji Block */
  }
          <div
    className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl sm:rounded-[2rem] flex items-center justify-center text-5xl sm:text-7xl shadow-2xl shrink-0 border"
    style={{
      backgroundColor: `${color}15`,
      boxShadow: `0 20px 40px ${color}20`,
      borderColor: `${color}30`
    }}
  >
            {day.emoji}
          </div>
          
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <div
    className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm"
    style={{ backgroundColor: `${color}20`, color }}
  >
                <Calendar className="w-3.5 h-3.5" />
                {day.dayName}, {day.date}
              </div>
              {day.highlight && <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 hidden sm:block" />
                  Highlight Day
                </div>}
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 tracking-tight leading-[1.1]">
              {day.city}
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl font-medium leading-relaxed max-w-2xl">
              {day.description}
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {
    /* Main ITINERARY details */
  }
          <div className="md:col-span-2 space-y-8">
            <h2 className="font-serif text-2xl font-bold border-b border-border/50 pb-4 flex items-center gap-2">
              Daily Schedule
            </h2>

            {
    /* Timeline Events */
  }
            <div className="space-y-6">
              {day.activities.morning && <div className="group flex gap-5">
                  <div className="flex flex-col items-center gap-3 mt-1 relative">
                    <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400 z-10 ring-4 ring-background transition-transform group-hover:scale-110">
                      <Sun className="w-5 h-5" />
                    </div>
                    {day.activities.afternoon && <div className="absolute top-10 bottom-[-24px] w-0.5 bg-gradient-to-b from-amber-200 to-orange-200 dark:from-amber-900 dark:to-orange-900" />}
                  </div>
                  <div className="flex-1 bg-card rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-md transition-shadow group-hover:border-amber-500/30">
                    <h3 className="text-sm font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest mb-2">Morning</h3>
                    <p className="text-foreground leading-relaxed">{day.activities.morning}</p>
                  </div>
                </div>}

              {day.activities.afternoon && <div className="group flex gap-5">
                  <div className="flex flex-col items-center gap-3 mt-1 relative">
                    <div className="w-10 h-10 rounded-2xl bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-400 z-10 ring-4 ring-background transition-transform group-hover:scale-110">
                      <Sunset className="w-5 h-5" />
                    </div>
                    {day.activities.evening && <div className="absolute top-10 bottom-[-24px] w-0.5 bg-gradient-to-b from-orange-200 to-indigo-200 dark:from-orange-900 dark:to-indigo-900" />}
                  </div>
                  <div className="flex-1 bg-card rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-md transition-shadow group-hover:border-orange-500/30">
                    <h3 className="text-sm font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest mb-2">Afternoon</h3>
                    <p className="text-foreground leading-relaxed">{day.activities.afternoon}</p>
                  </div>
                </div>}

              {day.activities.evening && <div className="group flex gap-5">
                  <div className="flex flex-col items-center gap-3 mt-1 relative">
                    <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 z-10 ring-4 ring-background transition-transform group-hover:scale-110">
                      <Moon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="flex-1 bg-card rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-md transition-shadow group-hover:border-indigo-500/30">
                    <h3 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-2">Evening</h3>
                    <p className="text-foreground leading-relaxed">{day.activities.evening}</p>
                  </div>
                </div>}
            </div>

            {day.highlightText && <div className="mt-8 overflow-hidden rounded-2xl relative border shadow-lg" style={{ borderColor: `${color}40` }}>
                 <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none mix-blend-overlay" />
                 <div className="p-6 md:p-8" style={{ backgroundColor: `${color}08` }}>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-background shadow-md flex items-center justify-center shrink-0">
                        <Sparkles className="w-6 h-6" style={{ color }} />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-1">Highlight of the Day</h4>
                        <p className="text-muted-foreground text-base leading-relaxed">{day.highlightText}</p>
                      </div>
                    </div>
                 </div>
               </div>}
            
          </div>

          {
    /* Sidebar details */
  }
          <div className="space-y-8">
            
            {
    /* Meals Card */
  }
            <div className="bg-card rounded-3xl p-6 border border-border/50 shadow-sm">
              <h3 className="font-serif text-xl font-bold mb-5 flex items-center gap-2">
                Included Meals
              </h3>
              <ul className="space-y-4">
                <li className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${day.meals.breakfast ? "bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400" : "bg-secondary text-muted-foreground"}`}>
                      <Coffee className="w-5 h-5" />
                    </div>
                    <span className="font-medium">Breakfast</span>
                  </div>
                  {day.meals.breakfast ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <span className="text-sm text-muted-foreground">Self-catered</span>}
                </li>
                <li className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${day.meals.lunch ? "bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400" : "bg-secondary text-muted-foreground"}`}>
                      <Utensils className="w-5 h-5" />
                    </div>
                    <span className="font-medium">Lunch</span>
                  </div>
                  {day.meals.lunch ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <span className="text-sm text-muted-foreground">Self-catered</span>}
                </li>
                <li className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${day.meals.dinner ? "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400" : "bg-secondary text-muted-foreground"}`}>
                      <UtensilsCrossed className="w-5 h-5" />
                    </div>
                    <span className="font-medium">Dinner</span>
                  </div>
                  {day.meals.dinner ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <span className="text-sm text-muted-foreground">Self-catered</span>}
                </li>
              </ul>
            </div>

            {
    /* Transfer Card */
  }
            {day.transfer && <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full blur-2xl" />
                <h3 className="font-serif text-xl font-bold mb-6 flex items-center gap-2">
                  <MapPin className="w-5 h-5" /> Journey Info
                </h3>
                
                <div className="flex justify-between items-center relative">
                  <div className="absolute top-1/2 left-0 right-0 h-px bg-white/20 -translate-y-1/2" />
                  
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-white ring-4 ring-slate-800" />
                    <span className="text-xs font-medium mt-2 text-white/80 uppercase tracking-wider">{day.transfer.from}</span>
                  </div>
                  
                  <div className="relative z-10 bg-slate-800 px-3 py-1 rounded-full border border-white/20 text-xs font-bold text-white shadow-md">
                    {day.transfer.duration}
                  </div>
                  
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-white ring-4 ring-slate-800" />
                    <span className="text-xs font-medium mt-2 text-white/80 uppercase tracking-wider">{day.transfer.to}</span>
                  </div>
                </div>
                
                <div className="mt-6 flex items-center gap-3 bg-white/10 rounded-xl p-3 backdrop-blur-md">
                  {(() => {
    const TransferIcon = getTransferIcon(day.transfer.method);
    return <TransferIcon className="w-5 h-5 text-white/80" />;
  })()}
                  <span className="font-medium text-sm">Transport: {day.transfer.method}</span>
                </div>
              </div>}

            {
    /* Experiences */
  }
            {(includedExperiences.length > 0 || optionalExperiences.length > 0) && <div className="space-y-4">
                <h3 className="font-serif text-xl font-bold">Experiences</h3>
                
                {includedExperiences.length > 0 && <div className="space-y-2">
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Included</span>
                    {includedExperiences.map((exp, idx) => <div key={idx} className="flex gap-3 bg-secondary/50 p-3 rounded-xl border border-border/50 items-center">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span className="text-sm font-medium">{exp.name}</span>
                      </div>)}
                  </div>}
                
                {optionalExperiences.length > 0 && <div className="space-y-2 mt-4">
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Optional Extras</span>
                    {optionalExperiences.map((exp, idx) => <div key={idx} className="flex gap-3 bg-card p-3 rounded-xl border border-border/80 shadow-sm items-center justify-between">
                        <span className="text-sm font-medium">{exp.name}</span>
                        {exp.price && <span className="text-xs font-bold bg-secondary px-2 py-1 rounded-md shrink-0">€{exp.price}</span>}
                      </div>)}
                  </div>}
              </div>}
          </div>
        </div>
      </main>
    </div>;
}
