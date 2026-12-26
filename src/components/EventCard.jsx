import Link from "next/link";
import { formatDate } from "@/lib/api";

export default function EventCard({ event }) {
  return (
    <article className="card bg-base-100 shadow-xl h-full">
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={event.thumbnailUrl}
          alt={event.title}
          className="h-48 w-full object-cover"
        />
      </figure>
      <div className="card-body">
        <span className="badge badge-success badge-outline w-fit">{event.eventType}</span>
        <h3 className="card-title">{event.title}</h3>
        <p className="text-sm opacity-70">📍 {event.location}</p>
        <p className="text-sm opacity-70">📅 {formatDate(event.eventDate)}</p>
        <div className="card-actions justify-end mt-2">
          <Link href={`/events/${event._id}`} className="btn btn-success text-white">
            View Event
          </Link>
        </div>
      </div>
    </article>
  );
}
