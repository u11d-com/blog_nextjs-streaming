"use client";
import { useEffect } from "react";
import { useAnalytics } from "./AnalyticsProvider";

export function PageRendered() {
  const { addEvent } = useAnalytics();

  useEffect(() => {
    addEvent(
      {
        name: "Page rendered",
        time: performance.now(),
      },
      "client"
    );
  }, [addEvent]);

  return null;
}
