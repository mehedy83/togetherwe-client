"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import PrivateRoute from "@/components/PrivateRoute";
import { EVENT_TYPES, eventApi, formatDate } from "@/lib/api";

function ManageEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    eventApi
      .getManage()
      .then((data) => setEvents(data.data || []))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleUpdate = async (e) => {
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

    setSaving(true);
    try {
      const data = await eventApi.update(editing._id, event);
      toast.success(data.message || "Event updated successfully");
      setEditing(null);
      load();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setSaving(true);
    try {
      const data = await eventApi.remove(deleting._id);
      toast.success(data.message || "Event deleted successfully");
      setDeleting(null);
      load();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl font-black tracking-tight">Manage Events</h1>
      <p className="opacity-70 mt-2">Events created by you. Only you can update or delete them.</p>

      <div className="overflow-x-auto mt-8">
        {loading ? (
          <div className="space-y-3">
            <div className="skeleton h-12 w-full" />
            <div className="skeleton h-12 w-full" />
            <div className="skeleton h-12 w-full" />
          </div>
        ) : events.length ? (
          <table className="table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Type</th>
                <th>Location</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event._id}>
                  <td className="font-semibold">{event.title}</td>
                  <td>{event.eventType}</td>
                  <td>{event.location}</td>
                  <td>{formatDate(event.eventDate)}</td>
                  <td>
                    <div className="flex gap-2">
                      <button type="button" className="btn btn-sm btn-outline" onClick={() => setEditing(event)}>
                        Update
                      </button>
                      <button type="button" className="btn btn-sm btn-error text-white" onClick={() => setDeleting(event)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-10">
            <p className="opacity-70">You have not created any event yet.</p>
            <Link href="/create-event" className="btn btn-success text-white mt-4">
              Create Your First Event
            </Link>
          </div>
        )}
      </div>

      {/* Update modal */}
      {editing && (
        <div className="modal modal-open">
          <div className="modal-box max-w-2xl">
            <h3 className="text-2xl font-black">Update Event</h3>
            <form className="space-y-2 mt-4" onSubmit={handleUpdate}>
              <label className="form-control">
                <span className="label-text font-semibold">Title</span>
                <input name="title" required defaultValue={editing.title} className="input input-bordered w-full" />
              </label>
              <label className="form-control">
                <span className="label-text font-semibold">Event Type</span>
                <select name="eventType" required defaultValue={editing.eventType} className="select select-bordered w-full">
                  {[...new Set([editing.eventType, ...EVENT_TYPES])].map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </label>
              <label className="form-control">
                <span className="label-text font-semibold">Location</span>
                <input name="location" required defaultValue={editing.location} className="input input-bordered w-full" />
              </label>
              <label className="form-control">
                <span className="label-text font-semibold">Event Date</span>
                <input
                  name="eventDate"
                  type="date"
                  required
                  defaultValue={new Date(editing.eventDate).toISOString().slice(0, 10)}
                  className="input input-bordered w-full"
                />
              </label>
              <label className="form-control">
                <span className="label-text font-semibold">Thumbnail Image URL</span>
                <input name="thumbnailUrl" type="url" required defaultValue={editing.thumbnailUrl} className="input input-bordered w-full" />
              </label>
              <label className="form-control">
                <span className="label-text font-semibold">Description</span>
                <textarea name="description" required rows={4} defaultValue={editing.description} className="textarea textarea-bordered w-full" />
              </label>
              <div className="modal-action">
                <button type="button" className="btn" onClick={() => setEditing(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-success text-white" disabled={saving}>
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleting && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="text-2xl font-black">Delete this event?</h3>
            <p className="py-4 opacity-80">
              “{deleting.title}” will be permanently deleted, along with its join records.
            </p>
            <div className="modal-action">
              <button type="button" className="btn" onClick={() => setDeleting(null)}>
                Cancel
              </button>
              <button type="button" className="btn btn-error text-white" onClick={handleDelete} disabled={saving}>
                {saving ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default function ManageEventsPage() {
  return (
    <PrivateRoute>
      <ManageEvents />
    </PrivateRoute>
  );
}
