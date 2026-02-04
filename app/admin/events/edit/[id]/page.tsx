"use client";

import { useState, useEffect } from "react";
import EventForm from "@/components/EventForm";

export default function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        params.then(({ id }) => {
            fetch(`/api/events/${id}`)
                .then((res) => res.json())
                .then((data) => {
                    if (data.success) {
                        setEvent(data.data);
                    }
                })
                .finally(() => setLoading(false));
        });
    }, [params]);

    if (loading) return <div className="p-8 text-center">Loading event...</div>;
    if (!event) return <div className="p-8 text-center text-red-500">Event not found</div>;

    return (
        <div className="p-8">
            <EventForm initialData={event} isEdit={true} />
        </div>
    );
}
