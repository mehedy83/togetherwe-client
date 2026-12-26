"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { eventApi, formatDate } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function EventDetailsPage({ params }) {
  const { id } = use(params);
  const { data: session, isPending: sessionPending } = useSession();
  const router = useRouter();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    eventApi
      .getById(id)
      .then((data) => setEvent(data.data))
      .catch(() => toast.error("Event not found"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleJoin = async () => {
    if (sessionPending) return;
    if (!session?.user) {
      toast.error("Please login first to join this event");
      router.push("/login");
      return;
    }

    setJoining(true);
    try {
      const data = await eventApi.join(id);
      toast.success(data.message || "Event joined successfully");
      router.push("/joined-events");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-12 space-y-4">
        <div className="skeleton h-80 w-full" />
        <div className="skeleton h-8 w-2/3" />
        <div className="skeleton h-4 w-1/2" />
      </section>
    );
  }

  if (!event) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-12">
        <h1 className="text-3xl font-black">Event not found</h1>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={event.thumbnailUrl}
        alt={event.title}
        className="h-80 w-full object-cover rounded-box shadow-xl"
      />
      <span className="badge badge-success badge-outline mt-6">{event.eventType}</span>
      <h1 className="text-4xl font-black tracking-tight mt-3">{event.title}</h1>
      <p className="mt-3 opacity-70">📍 {event.location}</p>
      <p className="opacity-70">📅 {formatDate(event.eventDate)}</p>
      <p className="opacity-70">Organised by {event.creatorEmail}</p>
      <p className="mt-6 leading-relaxed">{event.description}</p>
      <button
        type="button"
        className="btn btn-success text-white mt-8"
        onClick={handleJoin}
        disabled={joining}
      >
        {joining ? "Joining..." : "Join Event"}
      </button>
    </section>
  );
}
