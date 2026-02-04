"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect } from "react";
import { Users, BookOpen, Calendar, Settings } from "lucide-react";

export default function AdminDashboardPage() {
    const { user, loading } = useAuth();
    const router = useRouter();

    // Simple protection - in a real app, check role claims
    useEffect(() => {
        if (!loading && !user) {
            router.push("/login");
        }
    }, [user, loading, router]);

    if (loading || !user) {
        return <div className="p-16 text-center">Loading...</div>;
    }

    return (
        <div className="flex min-h-[calc(100vh-80px)] bg-gray-100">
            {/* Sidebar */}
            <div className="w-64 bg-maroon text-white p-6 hidden md:block">
                <h2 className="font-serif text-xl mb-8">Admin Panel</h2>
                <ul className="space-y-4">
                    <li className="flex items-center gap-3 font-bold text-gold cursor-pointer"><Users size={20} /> Students</li>
                    <li className="flex items-center gap-3 opacity-90 hover:opacity-100 hover:text-gold cursor-pointer transition-colors">
                        <Link href="/admin/courses" className="flex items-center gap-3"><BookOpen size={20} /> Courses</Link>
                    </li>
                    <li className="flex items-center gap-3 opacity-90 hover:opacity-100 hover:text-gold cursor-pointer transition-colors">
                        <Link href="/admin/events" className="flex items-center gap-3"><Calendar size={20} /> Events</Link>
                    </li>
                    <li className="flex items-center gap-3 opacity-70 cursor-not-allowed"><Settings size={20} /> Settings</li>
                </ul>
            </div>

            {/* Content */}
            <div className="flex-grow p-8">
                <h1 className="text-3xl font-serif text-maroon mb-8">Student Management</h1>

                <div className="bg-white rounded shadow p-6">
                    <div className="flex justify-between mb-4">
                        <h2 className="font-bold text-lg">Registered Users</h2>
                        <button className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700">Add New</button>
                    </div>

                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b">
                                <th className="pb-3 text-sm text-gray-500 font-normal">Name/Email</th>
                                <th className="pb-3 text-sm text-gray-500 font-normal">Enrolled Courses</th>
                                <th className="pb-3 text-sm text-gray-500 font-normal">Status</th>
                                <th className="pb-3 text-sm text-gray-500 font-normal">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            <tr className="group hover:bg-gray-50">
                                <td className="py-4">
                                    <p className="font-bold">{user.email}</p>
                                    <p className="text-xs text-gray-500">Admin</p>
                                </td>
                                <td className="py-4">All Access</td>
                                <td className="py-4"><span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Active</span></td>
                                <td className="py-4 text-blue-600 hover:underline cursor-pointer">Edit</td>
                            </tr>
                            <tr className="group hover:bg-gray-50">
                                <td className="py-4">
                                    <p className="font-bold">student@example.com</p>
                                    <p className="text-xs text-gray-500">Student</p>
                                </td>
                                <td className="py-4">BA (Hons)</td>
                                <td className="py-4"><span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Active</span></td>
                                <td className="py-4 text-blue-600 hover:underline cursor-pointer">Edit</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
