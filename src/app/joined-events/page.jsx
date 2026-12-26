"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import PrivateRoute from "@/components/PrivateRoute";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import EventCard from "@/components/EventCard";
import { eventApi } from "@/lib/api";

function JoinedEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    eventApi
      .getJoined()
      .then((data) => setEvents(data.data || []))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl font-black tracking-tight">Joined Events</h1>
      <p className="opacity-70 mt-2">Events you have joined, soonest first.</p>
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
          <div className="text-center py-10">
            <p className="opacity-70">You have not joined any event yet.</p>
            <Link href="/upcoming-events" className="btn btn-success text-white mt-4">
              Browse Upcoming Events
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default function JoinedEventsPage() {
  return (
    <PrivateRoute>
      <JoinedEvents />
    </PrivateRoute>
  );
}
