import Link from "next/link";
import { Calendar, MapPin, Clock } from "lucide-react";

const events = [
    {
        title: "Open Day 2025",
        date: "2025-03-15",
        time: "10:00 AM - 4:00 PM",
        location: "Cambridge Muslim College, 14 St Paul's Road",
        description: "Explore our campus, meet faculty, and learn about our programmes. Lunch provided.",
        slug: "open-day-2025"
    },
    {
        title: "Tea Over Books",
        date: "2025-02-20",
        time: "5:00 PM - 6:30 PM",
        location: "Library / Hybrid",
        description: "Monthly book club discussion. This month: 'Paradigms of Leadership' by Shaykh Abdal Hakim Murad.",
        slug: "tea-over-books-feb"
    },
    {
        title: "Paradigms of Leadership",
        date: "2025-02-28",
        time: "7:00 PM",
        location: "Auditorium",
        description: "Special lecture on leadership ethics in the modern world.",
        slug: "paradigms-leadership"
    }
];

export default function EventsPage() {
    return (
        <div className="py-16">
            <div className="container mx-auto px-4">
                <h1 className="font-serif text-4xl text-maroon mb-8 text-center">News & Events</h1>
                <div className="w-16 h-1 bg-gold mx-auto mb-16"></div>

                <div className="max-w-4xl mx-auto space-y-8">
                    {/* Winter Reading List Highlight */}
                    <div className="bg-maroon text-white p-8 rounded-sm mb-12 flex flex-col md:flex-row items-center gap-8">
                        <div className="flex-1">
                            <h2 className="font-serif text-2xl mb-4 text-gold">Winter Reading List 2025/26</h2>
                            <p className="mb-6 opacity-90">Curated by Shaykh Abdal Hakim Murad. Discover essential texts for the season.</p>
                            <Link href="#" className="inline-block border border-gold text-gold px-6 py-2 uppercase text-sm font-bold hover:bg-gold hover:text-maroon transition-colors">View List</Link>
                        </div>
                        <div className="w-full md:w-1/3 h-40 bg-black/20 flex items-center justify-center">
                            {/* Placeholder for Video/Image */}
                            <span className="opacity-50">Video Feature</span>
                        </div>
                    </div>

                    <h2 className="font-serif text-2xl text-maroon mb-6">Upcoming Events</h2>
                    {events.map((event) => (
                        <div key={event.slug} className="bg-white border-l-4 border-maroon p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6">
                            <div className="flex flex-col items-center justify-center bg-gray-50 p-4 min-w-[100px] text-center border rounded">
                                <span className="text-3xl font-bold text-maroon block">{new Date(event.date).getDate()}</span>
                                <span className="text-sm uppercase font-bold text-gray-500 block">{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                                <span className="text-xs text-gray-400 block">{new Date(event.date).getFullYear()}</span>
                            </div>

                            <div className="flex-grow">
                                <h3 className="font-serif text-2xl text-maroon mb-2">{event.title}</h3>
                                <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                                    <span className="flex items-center gap-1"><Clock size={16} /> {event.time}</span>
                                    <span className="flex items-center gap-1"><MapPin size={16} /> {event.location}</span>
                                </div>
                                <p className="text-gray-600 mb-4">{event.description}</p>
                                <Link href={`/events/${event.slug}`} className="text-maroon font-bold text-sm uppercase hover:underline">RSVP / Details &rarr;</Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
