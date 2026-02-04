"use client";

import { useState, useEffect } from "react";
import CourseForm from "@/components/CourseForm";

export default function EditCoursePage({ params }: { params: Promise<{ id: string }> }) {
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Unwrap params and fetch
        params.then(({ id }) => {
            fetch(`/api/courses/${id}`)
                .then((res) => res.json())
                .then((data) => {
                    if (data.success) {
                        setCourse(data.data);
                    }
                })
                .finally(() => setLoading(false));
        });
    }, [params]);

    if (loading) return <div className="p-8 text-center">Loading course...</div>;
    if (!course) return <div className="p-8 text-center text-red-500">Course not found</div>;

    return (
        <div className="p-8">
            <CourseForm initialData={course} isEdit={true} />
        </div>
    );
}
