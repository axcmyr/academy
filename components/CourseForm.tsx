"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface CourseFormProps {
    initialData?: any;
    isEdit?: boolean;
}

export default function CourseForm({ initialData, isEdit = false }: CourseFormProps) {
    const router = useRouter();
    const [formData, setFormData] = useState({
        title: "",
        slug: "",
        description: "",
        category: "short-course",
        price: 0,
        image: "",
        isPublished: true,
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const url = isEdit ? `/api/courses/${initialData._id}` : "/api/courses";
            const method = isEdit ? "PUT" : "POST";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            if (data.success) {
                router.push("/admin/courses");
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
            <h2 className="text-2xl font-serif text-maroon mb-6">{isEdit ? "Edit Course" : "Create New Course"}</h2>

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

            <div className="grid grid-cols-2 gap-4">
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
                    <label className="block text-gray-700 font-bold mb-2">Category</label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                    >
                        <option value="degree">Degree</option>
                        <option value="diploma">Diploma</option>
                        <option value="short-course">Short Course</option>
                    </select>
                </div>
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
                    <label className="block text-gray-700 font-bold mb-2">Price</label>
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        min="0"
                        step="0.01"
                    />
                </div>
                <div>
                    <label className="block text-gray-700 font-bold mb-2">Image URL</label>
                    <input
                        type="text"
                        name="image"
                        value={formData.image}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        placeholder="https://..."
                    />
                </div>
            </div>

            <div className="flex items-center gap-2">
                <input
                    type="checkbox"
                    name="isPublished"
                    // @ts-ignore
                    checked={formData.isPublished}
                    onChange={(e) => setFormData(prev => ({ ...prev, isPublished: e.target.checked }))}
                    id="isPublished"
                />
                <label htmlFor="isPublished" className="text-gray-700">Published?</label>
            </div>

            <div className="flex justify-end gap-4 pt-4">
                <Link href="/admin/courses" className="px-4 py-2 text-gray-600 hover:text-gray-800">Cancel</Link>
                <button
                    type="submit"
                    disabled={loading}
                    className="bg-maroon text-white px-6 py-2 rounded hover:bg-[#6d1b1b] disabled:opacity-50"
                >
                    {loading ? "Saving..." : "Save Course"}
                </button>
            </div>
        </form>
    );
}
