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
    text: "Future events only, sorted by date, with location and type at a glance.",
    className: "bg-teal-700 text-white",
  },
  {
    icon: "🤝",
    title: "Join in one click",
    text: "Login, tap Join, and it lands in your Joined Events — duplicates blocked automatically.",
    className: "bg-amber-100 text-stone-900",
  },
  {
    icon: "🛠️",
    title: "Manage your events",
    text: "Your private dashboard: update or delete only the events you created.",
    className: "bg-stone-900 text-white",
  },
];

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=80&auto=format&fit=crop",
    label: "Winter clothes distribution",
  },
  {
    src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80&auto=format&fit=crop",
    label: "Tree plantation day",
  },
  {
    src: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=800&q=80&auto=format&fit=crop",
    label: "Community cleanup drive",
  },
  {
    src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&q=80&auto=format&fit=crop",
    label: "Community food drive",
  },
];

export default function HomePage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");

  useEffect(() => {
    eventApi
      .getRecent()
      .then((data) => setEvents(data.data || []))
      .catch(() => toast.error("Could not load recent events"))
      .finally(() => setLoading(false));
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }
    toast.success("Subscribed! New events will land in your inbox.");
    setEmail("");
  };

  return (
    <div>
      {/* Banner — split hero */}
      <section className="mx-auto max-w-6xl px-4 py-14 lg:py-20 grid gap-10 lg:grid-cols-2 items-center">
        <div>
          <span className="inline-block bg-amber-100 text-amber-800 font-extrabold text-[11px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full">
            Community · Care · Change
          </span>
          <h1 className="font-display text-5xl lg:text-6xl leading-[1.05] tracking-tight mt-5">
            Your neighbourhood,{" "}
            <em className="text-teal-700">held together</em> by helping hands.
          </h1>
          <p className="py-6 opacity-75 leading-relaxed max-w-lg">
            TogetherWe connects people who want to help with the events that
            need them — clothes distribution, cleanups, plantation, food
            drives and more, right where you live.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/upcoming-events"
              className="btn bg-teal-700 hover:bg-teal-800 text-white border-none rounded-full px-6"
            >
              Explore Upcoming Events
            </Link>
            <Link
              href="/create-event"
              className="btn btn-outline rounded-full px-6"
            >
              Create an Event
            </Link>
          </div>
          <p className="mt-6 text-sm opacity-70">
            ★★★★★ Loved by volunteers across Dhaka and beyond
          </p>
        </div>
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1000&q=80&auto=format&fit=crop"
            alt="Volunteers at a community food drive"
            className="w-full h-[340px] lg:h-[420px] object-cover rounded-3xl"
          />
          <div className="absolute left-4 bottom-4 bg-base-100 rounded-2xl px-4 py-3 shadow-xl text-sm">
            <b className="block">Community Food Drive</b>
            <span className="opacity-70">📍 Mohammadpur · volunteers joined</span>
          </div>
        </div>
      </section>

      {/* Features — bento tiles */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="font-display text-4xl tracking-tight">Why TogetherWe</h2>
        <p className="opacity-70 mt-2">
          Built for community action, designed to feel effortless.
        </p>
        <div className="grid gap-4 md:grid-cols-3 mt-8">
          {features.map((feature) => (
            <article
              key={feature.title}
              className={`rounded-3xl p-6 min-h-[170px] ${feature.className}`}
            >
              <span className="text-3xl">{feature.icon}</span>
              <h3 className="font-bold text-lg mt-3">{feature.title}</h3>
              <p className="opacity-85 text-sm leading-relaxed mt-1">
                {feature.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Recent upcoming events (6, from the database) */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="font-display text-4xl tracking-tight">
          Recent Upcoming Events
        </h2>
        <p className="opacity-70 mt-2">The nearest community events you can join.</p>
        <div className="mt-8">
          {loading ? (
            <LoadingSkeleton />
          ) : events.length ? (
            <div className="space-y-3">
              {events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          ) : (
            <p className="opacity-70">No upcoming events yet. Be the first to create one.</p>
          )}
        </div>
      </section>

      {/* Gallery (static, meaningful images) */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="font-display text-4xl tracking-tight">
          Moments from the community
        </h2>
        <p className="opacity-70 mt-2">Real drives, real people.</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-8">
          {gallery.map((item) => (
            <figure
              key={item.label}
              className="relative rounded-2xl overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.label}
                className="h-44 w-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 px-3 pb-3 pt-8 text-white text-sm font-bold bg-gradient-to-t from-black/75 to-transparent">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Newsletter (design only) */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-3xl bg-stone-900 text-white p-10 text-center">
          <h2 className="font-display text-3xl tracking-tight">
            Never miss a chance to help
          </h2>
          <p className="opacity-80 mt-2">
            Get new community events in your area, once a week.
          </p>
          <form
            onSubmit={handleSubscribe}
            className="mt-6 flex flex-wrap justify-center gap-3"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="input input-bordered rounded-full text-stone-900 w-72 max-w-full"
            />
            <button
              type="submit"
              className="btn bg-amber-600 hover:bg-amber-700 text-white border-none rounded-full px-6"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
