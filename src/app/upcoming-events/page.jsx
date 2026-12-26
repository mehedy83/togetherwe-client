"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { eventApi } from "@/lib/api";
import EventCard from "@/components/EventCard";
import LoadingSkeleton from "@/components/LoadingSkeleton";

export default function UpcomingEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    eventApi
      .getUpcoming()
      .then((data) => setEvents(data.data || []))
      .catch(() => toast.error("Could not load upcoming events"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl font-black tracking-tight">Upcoming Events</h1>
      <p className="opacity-70 mt-2">
        Every future community event, soonest first. Past events never appear here.
      </p>
      <div className="mt-8">
        {loading ? (
          <LoadingSkeleton />
        ) : events.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        ) : (
          <p className="opacity-70">No upcoming events right now.</p>
        )}
      </div>
    </section>
  );
}
