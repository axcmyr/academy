"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Edit, Trash2 } from "lucide-react";

interface Event {
    _id: string;
    title: string;
    date: string;
    location: string;
}

export default function AdminEventsPage() {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const res = await fetch("/api/events");
            const data = await res.json();
            if (data.success) {
                setEvents(data.data);
            }
        } catch (error) {
            console.error("Failed to fetch events", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this event?")) return;

        try {
            const res = await fetch(`/api/events/${id}`, { method: "DELETE" });
            const data = await res.json();
            if (data.success) {
                setEvents(events.filter((e) => e._id !== id));
            } else {
                alert("Failed to delete event");
            }
        } catch (error) {
            console.error("Error deleting event", error);
        }
    };

    if (loading) return <div className="p-8 text-center">Loading events...</div>;

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-serif text-maroon">Manage Events</h1>
                <Link
                    href="/admin/events/new"
                    className="bg-green-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-green-700 transition-colors"
                >
                    <Plus size={18} /> Add New Event
                </Link>
            </div>

            <div className="bg-white rounded shadow overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="p-4 font-bold text-gray-600">Title</th>
                            <th className="p-4 font-bold text-gray-600">Date</th>
                            <th className="p-4 font-bold text-gray-600">Location</th>
                            <th className="p-4 font-bold text-gray-600 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {events.map((event) => (
                            <tr key={event._id} className="hover:bg-gray-50">
                                <td className="p-4 font-medium">{event.title}</td>
                                <td className="p-4">{new Date(event.date).toLocaleDateString()}</td>
                                <td className="p-4">{event.location}</td>
                                <td className="p-4 text-right">
                                    <div className="flex justify-end gap-3">
                                        <Link href={`/admin/events/edit/${event._id}`} className="text-blue-600 hover:text-blue-800">
                                            <Edit size={18} />
                                        </Link>
                                        <button onClick={() => handleDelete(event._id)} className="text-red-600 hover:text-red-800">
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {events.length === 0 && (
                            <tr>
                                <td colSpan={4} className="p-8 text-center text-gray-500">No events found. Add one to get started.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
