"use client";

import React, {
  createContext,
  useContext,
  useState,
  PropsWithChildren,
  useCallback,
} from "react";

export interface AnalyticsEvent {
  name: string;
  time: number;
}

export type AnalyticsEventMode = "server" | "client";

interface AnalyticsContextProps {
  base: number;
}

interface AnalyticsContextType {
  addEvent: (event: AnalyticsEvent, mode: AnalyticsEventMode) => void;
  events: AnalyticsEvent[];
}

const AnalyticsContext = createContext<AnalyticsContextType | undefined>({
  addEvent: () => {},
  events: [],
});

export function AnalyticsProvider({
  base,
  children,
}: PropsWithChildren<AnalyticsContextProps>) {
  const [baseTime] = useState(base);
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);

  const addEvent = useCallback(
    (event: AnalyticsEvent, mode: AnalyticsEventMode) => {
      let time = Math.round(event.time);

      if (mode === "server") {
        time = Math.round(time - baseTime);
      }

      setEvents((prev) => [...prev, { ...event, time }]);
    },
    [baseTime]
  );

  return (
    <AnalyticsContext.Provider value={{ events, addEvent }}>
      {children}
    </AnalyticsContext.Provider>
  );
}

export function useAnalytics() {
  const ctx = useContext(AnalyticsContext);
  if (!ctx)
    throw new Error("useAnalytics must be used within AnalyticsProvider");
  return ctx;
}
