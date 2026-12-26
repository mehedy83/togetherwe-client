import Link from "next/link";
import { formatDate } from "@/lib/api";

export default function EventCard({ event }) {
  const date = new Date(event.eventDate);
  const day = Number.isNaN(date.getTime()) ? "--" : date.getDate();
  const month = Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleString("en-GB", { month: "short" });
  const year = Number.isNaN(date.getTime()) ? "" : date.getFullYear();

  return (
    <article className="flex flex-wrap items-center gap-4 bg-base-100 border border-base-300 rounded-3xl p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="bg-teal-700 text-white rounded-2xl text-center px-4 py-3 min-w-16">
        <b className="block text-2xl leading-none">{day}</b>
        <span className="text-[11px] uppercase tracking-wider">
          {month} {year}
        </span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={event.thumbnailUrl}
        alt={event.title}
        className="w-28 h-20 object-cover rounded-xl"
      />
      <div className="flex-1 min-w-44">
        <span className="badge bg-amber-100 text-amber-800 border-none font-bold">
          {event.eventType}
        </span>
        <h3 className="font-bold text-lg mt-1">{event.title}</h3>
        <p className="text-sm opacity-70">
          📍 {event.location} · 📅 {formatDate(event.eventDate)}
        </p>
      </div>
      <Link
        href={`/events/${event._id}`}
        className="btn bg-teal-700 hover:bg-teal-800 text-white border-none rounded-full px-6"
      >
        View Event
      </Link>
    </article>
  );
}
