"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";

export default function DashboardPage() {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push("/login");
        }
    }, [user, loading, router]);

    if (loading || !user) {
        return <div className="p-16 text-center">Loading...</div>;
    }

    return (
        <div className="py-16 bg-gray-50 min-h-[calc(100vh-80px)]">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center mb-12">
                    <h1 className="font-serif text-4xl text-maroon">Student Dashboard</h1>
                    <p className="text-gray-600">Welcome back, {user.email}</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* My Courses */}
                    <div className="md:col-span-2 space-y-8">
                        <h2 className="font-serif text-2xl text-maroon border-b pb-4">My Courses</h2>

                        <div className="bg-white p-6 rounded shadow-sm flex gap-6">
                            <div className="w-32 h-24 bg-gray-200 rounded"></div>
                            <div>
                                <h3 className="font-bold text-lg mb-2">How We Know What We Know</h3>
                                <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                                    <div className="bg-maroon h-2 rounded-full" style={{ width: '45%' }}></div>
                                </div>
                                <p className="text-xs text-gray-500 mb-2">45% Complete</p>
                                <Link href="/learn/how-we-know" className="text-maroon font-bold text-sm uppercase hover:underline">Continue Learning</Link>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded shadow-sm flex gap-6">
                            <div className="w-32 h-24 bg-gray-200 rounded"></div>
                            <div>
                                <h3 className="font-bold text-lg mb-2">Classical Arabic: Level 1</h3>
                                <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                                    <div className="bg-maroon h-2 rounded-full" style={{ width: '10%' }}></div>
                                </div>
                                <p className="text-xs text-gray-500 mb-2">10% Complete</p>
                                <Link href="/learn/classical-arabic" className="text-maroon font-bold text-sm uppercase hover:underline">Continue Learning</Link>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        <h2 className="font-serif text-2xl text-maroon border-b pb-4">Upcoming Events</h2>
                        <div className="bg-white p-6 rounded shadow-sm">
                            <ul className="space-y-4">
                                <li className="pb-4 border-b last:border-0 last:pb-0">
                                    <span className="text-xs font-bold text-gold uppercase block mb-1">Feb 20</span>
                                    <span className="font-bold block">Tea Over Books</span>
                                    <span className="text-sm text-gray-500">5:00 PM • Library</span>
                                </li>
                                <li className="pb-4 border-b last:border-0 last:pb-0">
                                    <span className="text-xs font-bold text-gold uppercase block mb-1">Feb 28</span>
                                    <span className="font-bold block">Paradigms of Leadership</span>
                                    <span className="text-sm text-gray-500">7:00 PM • Auditorium</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
