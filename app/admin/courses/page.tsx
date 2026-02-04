"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Edit, Trash2 } from "lucide-react";

interface Course {
    _id: string;
    title: string;
    category: string;
    price: number;
    isPublished: boolean;
}

export default function AdminCoursesPage() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const res = await fetch("/api/courses");
            const data = await res.json();
            if (data.success) {
                setCourses(data.data);
            }
        } catch (error) {
            console.error("Failed to fetch courses", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this course?")) return;

        try {
            const res = await fetch(`/api/courses/${id}`, { method: "DELETE" });
            const data = await res.json();
            if (data.success) {
                setCourses(courses.filter((c) => c._id !== id));
            } else {
                alert("Failed to delete course");
            }
        } catch (error) {
            console.error("Error deleting course", error);
        }
    };

    if (loading) return <div className="p-8 text-center">Loading courses...</div>;

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-serif text-maroon">Manage Courses</h1>
                <Link
                    href="/admin/courses/new"
                    className="bg-green-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-green-700 transition-colors"
                >
                    <Plus size={18} /> Add New Course
                </Link>
            </div>

            <div className="bg-white rounded shadow overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="p-4 font-bold text-gray-600">Title</th>
                            <th className="p-4 font-bold text-gray-600">Category</th>
                            <th className="p-4 font-bold text-gray-600">Price</th>
                            <th className="p-4 font-bold text-gray-600">Status</th>
                            <th className="p-4 font-bold text-gray-600 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {courses.map((course) => (
                            <tr key={course._id} className="hover:bg-gray-50">
                                <td className="p-4 font-medium">{course.title}</td>
                                <td className="p-4 capitalize">{course.category.replace("-", " ")}</td>
                                <td className="p-4">${course.price}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs ${course.isPublished ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}`}>
                                        {course.isPublished ? "Published" : "Draft"}
                                    </span>
                                </td>
                                <td className="p-4 text-right">
                                    <div className="flex justify-end gap-3">
                                        <Link href={`/admin/courses/edit/${course._id}`} className="text-blue-600 hover:text-blue-800">
                                            <Edit size={18} />
                                        </Link>
                                        <button onClick={() => handleDelete(course._id)} className="text-red-600 hover:text-red-800">
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {courses.length === 0 && (
                            <tr>
                                <td colSpan={5} className="p-8 text-center text-gray-500">No courses found. Add one to get started.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
