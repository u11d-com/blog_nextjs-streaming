"use client";

import { useMemo } from "react";
import { useAnalytics } from "./AnalyticsProvider";

export const EventList = () => {
  const { events } = useAnalytics();

  const sortedEvents = useMemo(() => {
    return events.sort((a, b) => a.time - b.time);
  }, [events]);

  return (
    <ul className="space-y-3 max-h-64 overflow-y-auto p-1">
      {sortedEvents.length === 0 ? (
        <li className="text-center text-gray-400 italic py-6">No events</li>
      ) : (
        sortedEvents.map((event, index) => (
          <li
            key={index}
            className="flex items-center gap-3 bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-xl shadow border border-blue-200 hover:shadow-md transition group"
          >
            <span className="text-blue-500 text-lg">🔔</span>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-blue-900 truncate group-hover:text-blue-700 transition">
                {event.name}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Started after{" "}
                <span className="font-mono tabular-nums">
                  {event.time.toFixed(2)} ms
                </span>{" "}
              </div>
            </div>
          </li>
        ))
      )}
    </ul>
  );
};
