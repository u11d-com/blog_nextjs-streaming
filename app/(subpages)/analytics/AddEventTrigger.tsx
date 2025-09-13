"use client";

import { useEffect, useRef } from "react";
import {
  AnalyticsEvent,
  AnalyticsEventMode,
  useAnalytics,
} from "./AnalyticsProvider";

interface Props {
  event: AnalyticsEvent;
  mode: AnalyticsEventMode;
}

export const AddEventTrigger = ({ event, mode }: Props) => {
  const { addEvent } = useAnalytics();

  const eventPushedRef = useRef(false);

  useEffect(() => {
    if (!eventPushedRef.current) {
      addEvent(event, mode);
      eventPushedRef.current = true;
    }
  }, [addEvent, event, mode]);

  return null;
};
