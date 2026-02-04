import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Course from '../models/Course';
import Event from '../models/Event';

dotenv.config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

const programmes = [
    {
        title: "BA (Hons) in Islamic Studies",
        description: "A comprehensive undergraduate degree validated by the Open University. Focuses on classical Islamic texts and modern social sciences. Arabic prerequisite.",
        slug: "ba-islamic-studies",
        category: "degree",
        image: "https://placehold.co/600x400/8B2323/white?text=BA+Degree",
        price: 9250,
        isPublished: true
    },
    {
        title: "Diploma in Contextual Islamic Studies & Leadership",
        description: "An advanced programme for graduates of traditional Islamic seminaries, bridging traditional scholarship with modern context.",
        slug: "diploma-contextual-islamic-studies",
        category: "diploma",
        image: "https://placehold.co/600x400/BAA276/333?text=Contextual+Diploma",
        price: 4500,
        isPublished: true
    },
    {
        title: "Diploma in Islamic Psychology",
        description: "An innovative programme bridging Islamic tradition with modern psychology, developed by leading experts.",
        slug: "diploma-islamic-psychology",
        category: "diploma",
        image: "https://placehold.co/600x400/333/white?text=Psychology+Diploma",
        price: 3500,
        isPublished: true
    },
    {
        title: "Classical Arabic",
        description: "Full-time or online options available. Master the language of the Quran and classical texts.",
        slug: "classical-arabic",
        category: "short-course",
        image: "https://placehold.co/600x400/555/white?text=Arabic",
        price: 1200,
        isPublished: true
    }
];

const onlineCourses = [
    { title: "How We Know What We Know", price: 58.80, slug: "how-we-know", category: 'short-course', description: "Epistemology in Islam.", image: "https://placehold.co/600x400/333/white?text=Epistemology" },
    { title: "What is Sufism?", price: 58.80, slug: "what-is-sufism", category: 'short-course', description: "Introduction to Tasawwuf.", image: "https://placehold.co/600x400/333/white?text=Sufism" },
    { title: "Meanings of Prayer", price: 58.80, slug: "meanings-of-prayer", category: 'short-course', description: "Spiritual dimensions of Salah.", image: "https://placehold.co/600x400/333/white?text=Prayer" }
];

const events = [
    {
        title: "Open Day 2025",
        date: new Date("2025-03-15T10:00:00"),
        location: "Cambridge Muslim College, 14 St Paul's Road",
        description: "Explore our campus, meet faculty, and learn about our programmes. Lunch provided.",
        slug: "open-day-2025"
    },
    {
        title: "Tea Over Books",
        date: new Date("2025-02-20T17:00:00"),
        location: "Library / Hybrid",
        description: "Monthly book club discussion. This month: 'Paradigms of Leadership' by Shaykh Abdal Hakim Murad.",
        slug: "tea-over-books-feb"
    },
    {
        title: "Paradigms of Leadership",
        date: new Date("2025-02-28T19:00:00"),
        location: "Auditorium",
        description: "Special lecture on leadership ethics in the modern world.",
        slug: "paradigms-leadership"
    }
];

async function seed() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI!);
        console.log('Connected.');

        console.log('Clearing existing data...');
        // @ts-ignore
        await Course.deleteMany({});
        // @ts-ignore
        await Event.deleteMany({});

        console.log('Seeding courses...');
        await Course.insertMany([...programmes, ...onlineCourses]);

        console.log('Seeding events...');
        await Event.insertMany(events);

        console.log('Seeding complete! 🌱');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
}

seed();
