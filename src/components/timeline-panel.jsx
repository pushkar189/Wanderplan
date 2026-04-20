"use client";
import { destinationColors } from "@/lib/trip-data";
import { TimelineCard } from "./timeline-card";
import { TransferConnector } from "./transfer-connector";
export function TimelinePanel({ trip, activeDay, onDayClick }) {
  return <div className="relative">
      {
    /* Timeline vertical line */
  }
      <div className="absolute left-[38px] sm:left-[46px] top-[50px] bottom-[50px] w-0.5 bg-gradient-to-b from-border via-border/50 to-border rounded-full" />
      
      <div className="space-y-6 sm:space-y-8">
        {trip.itinerary.map((day, index) => {
    const isLast = index === trip.itinerary.length - 1;
    const nextDay = trip.itinerary[index + 1];
    const showTransfer = day.transfer && nextDay;
    const color = destinationColors[day.city] || "#6366f1";
    const nextColor = nextDay ? destinationColors[nextDay.city] || "#6366f1" : color;
    const isCompleted = activeDay > day.day;
    const isActive = activeDay === day.day;
    return <div key={day.day} className="relative">
              {
      /* Day Card */
    }
              <TimelineCard
      day={day}
      tripId={trip.id}
      isActive={isActive}
      isCompleted={isCompleted}
      onClick={() => onDayClick(day.day)}
      color={color}
    />

              {
      /* Transfer Connector */
    }
              {showTransfer && day.transfer && <div className="py-4 sm:py-6 pl-[52px] sm:pl-[64px]">
                  <TransferConnector
      from={day.transfer.from}
      to={day.transfer.to}
      method={day.transfer.method}
      duration={day.transfer.duration}
      color={nextColor}
      isActive={isActive}
      isCompleted={isCompleted}
    />
                </div>}
            </div>;
  })}
      </div>
    </div>;
}
