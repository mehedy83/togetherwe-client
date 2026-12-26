"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { eventApi } from "@/lib/api";
import EventCard from "@/components/EventCard";
import LoadingSkeleton from "@/components/LoadingSkeleton";

const features = [
  {
    icon: "🧭",
    title: "Find nearby events",
    text: "Browse upcoming cleanups, donations, and plantation drives by location and date.",
  },
  {
    icon: "🤝",
    title: "Join in one click",
    text: "Logged-in users can join an event and see it instantly in Joined Events.",
  },
  {
    icon: "🛠️",
    title: "Manage your events",
    text: "Creators can update or delete only their own events from a private dashboard.",
  },
];

const gallery = [
  { seed: "togetherwe-clothes", label: "Winter clothes distribution" },
  { seed: "togetherwe-plant", label: "Tree plantation day" },
  { seed: "togetherwe-clean", label: "Neighbourhood cleanup" },
  { seed: "togetherwe-food", label: "Community food drive" },
];

export default function HomePage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    eventApi
      .getRecent()
      .then((data) => setEvents(data.data || []))
      .catch(() => toast.error("Could not load recent events"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Banner */}
      <section className="hero bg-success/10 py-20">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <p className="font-bold uppercase tracking-widest text-success">
              Social development, together
            </p>
            <h1 className="text-5xl lg:text-6xl font-black tracking-tight mt-3">
              Small acts. Stronger neighbourhoods.
            </h1>
            <p className="py-6 opacity-80">
              Create, join, and track community service events near you — from
              winter clothes distribution in Mirpur to clean-up drives,
              plantation days, and donation campaigns.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/upcoming-events" className="btn btn-success text-white">
                Explore Upcoming Events
              </Link>
              <Link href="/create-event" className="btn btn-outline">
                Create an Event
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl lg:text-4xl font-black tracking-tight text-center">
          Built for community action
        </h2>
        <div className="grid gap-6 md:grid-cols-3 mt-10">
          {features.map((feature) => (
            <article key={feature.title} className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <span className="text-4xl">{feature.icon}</span>
                <h3 className="card-title">{feature.title}</h3>
                <p className="opacity-80">{feature.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Recent upcoming events (6, from the database) */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-3xl lg:text-4xl font-black tracking-tight">
          Recent Upcoming Events
        </h2>
        <p className="opacity-70 mt-2">The nearest community events you can join.</p>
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
            <p className="opacity-70">No upcoming events yet. Be the first to create one.</p>
          )}
        </div>
      </section>

      {/* Gallery (static) */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl lg:text-4xl font-black tracking-tight">
          Moments from the community
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {gallery.map((item) => (
            <figure key={item.seed} className="rounded-box overflow-hidden shadow">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://picsum.photos/seed/${item.seed}/600/450`}
                alt={item.label}
                className="h-44 w-full object-cover"
              />
              <figcaption className="bg-base-100 px-3 py-2 text-sm font-semibold">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Newsletter (design only) */}
      <section className="mx-auto max-w-6xl px-4 pb-4">
        <div className="rounded-box bg-warning text-warning-content p-10 text-center">
          <h2 className="text-3xl font-black tracking-tight">
            Never miss a chance to help
          </h2>
          <p className="mt-2 opacity-80">
            Subscribe for new community events in your area.
          </p>
          <form
            className="join mt-6 w-full max-w-md mx-auto"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Subscribed! Welcome to TogetherWe.");
              e.target.reset();
            }}
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              className="input join-item w-full text-base-content"
            />
            <button type="submit" className="btn btn-success text-white join-item">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
