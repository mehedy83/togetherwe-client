"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import PrivateRoute from "@/components/PrivateRoute";
import { EVENT_TYPES, eventApi } from "@/lib/api";

function CreateEventForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  const handleCreate = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const event = {
      title: form.get("title")?.trim(),
      description: form.get("description")?.trim(),
      eventType: form.get("eventType"),
      thumbnailUrl: form.get("thumbnailUrl")?.trim(),
      location: form.get("location")?.trim(),
      eventDate: form.get("eventDate"),
    };

    if (Object.values(event).some((value) => !value)) {
      toast.error("All fields are required");
      return;
    }

    if (new Date(event.eventDate) <= new Date()) {
      toast.error("Event date must be in the future");
      return;
    }

    setLoading(true);
    try {
      const data = await eventApi.create(event);
      toast.success(data.message || "Event created successfully");
      router.push("/upcoming-events");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-4xl font-black tracking-tight">Create Event</h1>
      <p className="opacity-70 mt-2">Bring your community together for a good cause.</p>

      <form className="card bg-base-100 shadow-xl mt-8" onSubmit={handleCreate}>
        <div className="card-body space-y-2">
          <label className="form-control">
            <span className="label-text font-semibold">Title</span>
            <input name="title" required placeholder="Winter Clothes Distribution" className="input input-bordered w-full" />
          </label>

          <label className="form-control">
            <span className="label-text font-semibold">Event Type</span>
            <select name="eventType" required defaultValue="" className="select select-bordered w-full">
              <option value="" disabled>Select a type</option>
              {EVENT_TYPES.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </label>

          <label className="form-control">
            <span className="label-text font-semibold">Location</span>
            <input name="location" required placeholder="Mirpur 10, Dhaka" className="input input-bordered w-full" />
          </label>

          <label className="form-control">
            <span className="label-text font-semibold">Event Date</span>
            <input name="eventDate" type="date" required min={tomorrow} className="input input-bordered w-full" />
          </label>

          <label className="form-control">
            <span className="label-text font-semibold">Thumbnail Image URL</span>
            <input name="thumbnailUrl" type="url" required placeholder="https://..." className="input input-bordered w-full" />
          </label>

          <label className="form-control">
            <span className="label-text font-semibold">Description</span>
            <textarea name="description" required rows={4} placeholder="What will volunteers do?" className="textarea textarea-bordered w-full" />
          </label>

          <button type="submit" className="btn btn-success text-white mt-4" disabled={loading}>
            {loading ? "Creating..." : "Create Event"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default function CreateEventPage() {
  return (
    <PrivateRoute>
      <CreateEventForm />
    </PrivateRoute>
  );
}
