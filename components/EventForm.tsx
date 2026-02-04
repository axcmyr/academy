"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface EventFormProps {
    initialData?: any;
    isEdit?: boolean;
}

export default function EventForm({ initialData, isEdit = false }: EventFormProps) {
    const router = useRouter();
    const [formData, setFormData] = useState({
        title: "",
        slug: "",
        description: "",
        date: "",
        location: "",
        registrationLink: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (initialData) {
            // Format date for datetime-local input
            const date = new Date(initialData.date);
            const formattedDate = date.toISOString().slice(0, 16);

            setFormData({
                ...initialData,
                date: formattedDate
            });
        }
    }, [initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const url = isEdit ? `/api/events/${initialData._id}` : "/api/events";
            const method = isEdit ? "PUT" : "POST";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            if (data.success) {
                router.push("/admin/events");
                router.refresh();
            } else {
                setError(data.error || "Something went wrong");
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow max-w-2xl mx-auto space-y-6">
            <h2 className="text-2xl font-serif text-maroon mb-6">{isEdit ? "Edit Event" : "Create New Event"}</h2>

            {error && <div className="bg-red-50 text-red-600 p-3 rounded">{error}</div>}

            <div>
                <label className="block text-gray-700 font-bold mb-2">Title</label>
                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                    required
                />
            </div>

            <div>
                <label className="block text-gray-700 font-bold mb-2">Slug</label>
                <input
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                    required
                />
            </div>

            <div>
                <label className="block text-gray-700 font-bold mb-2">Description</label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full border p-2 rounded h-32"
                    required
                ></textarea>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-gray-700 font-bold mb-2">Date & Time</label>
                    <input
                        type="datetime-local"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>
                <div>
                    <label className="block text-gray-700 font-bold mb-2">Location</label>
                    <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>
            </div>

            <div>
                <label className="block text-gray-700 font-bold mb-2">Registration Link (Optional)</label>
                <input
                    type="text"
                    name="registrationLink"
                    value={formData.registrationLink}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                    placeholder="https://..."
                />
            </div>

            <div className="flex justify-end gap-4 pt-4">
                <Link href="/admin/events" className="px-4 py-2 text-gray-600 hover:text-gray-800">Cancel</Link>
                <button
                    type="submit"
                    disabled={loading}
                    className="bg-maroon text-white px-6 py-2 rounded hover:bg-[#6d1b1b] disabled:opacity-50"
                >
                    {loading ? "Saving..." : "Save Event"}
                </button>
            </div>
        </form>
    );
}
