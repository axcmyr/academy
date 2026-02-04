import Link from "next/link";

const programmes = [
    {
        title: "BA (Hons) in Islamic Studies",
        description: "A comprehensive undergraduate degree validated by the Open University. Focuses on classical Islamic texts and modern social sciences. Arabic prerequisite.",
        slug: "ba-islamic-studies",
        image: "https://placehold.co/600x400/8B2323/white?text=BA+Degree"
    },
    {
        title: "Diploma in Contextual Islamic Studies & Leadership",
        description: "An advanced programme for graduates of traditional Islamic seminaries, bridging traditional scholarship with modern context.",
        slug: "diploma-contextual-islamic-studies",
        image: "https://placehold.co/600x400/BAA276/333?text=Contextual+Diploma"
    },
    {
        title: "Diploma in Islamic Psychology",
        description: "An innovative programme bridging Islamic tradition with modern psychology, developed by leading experts.",
        slug: "diploma-islamic-psychology",
        image: "https://placehold.co/600x400/333/white?text=Psychology+Diploma"
    },
    {
        title: "Classical Arabic",
        description: "Full-time or online options available. Master the language of the Quran and classical texts.",
        slug: "classical-arabic",
        image: "https://placehold.co/600x400/555/white?text=Arabic"
    }
];

const onlineCourses = [
    { title: "How We Know What We Know", price: "$58.80", slug: "how-we-know" },
    { title: "What is Sufism?", price: "$58.80", slug: "what-is-sufism" },
    { title: "Meanings of Prayer", price: "$58.80", slug: "meanings-of-prayer" }
];

export default function ProgrammesPage() {
    return (
        <div className="py-16">
            <div className="container mx-auto px-4">
                <h1 className="font-serif text-4xl text-maroon mb-8 text-center">Our Programmes</h1>
                <div className="w-16 h-1 bg-gold mx-auto mb-16"></div>

                {/* Academic Programmes */}
                <div className="grid md:grid-cols-2 gap-12 mb-20">
                    {programmes.map((prog) => (
                        <div key={prog.slug} className="bg-white rounded shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow">
                            <div className="h-64 bg-gray-200 bg-cover bg-center" style={{ backgroundImage: `url('${prog.image}')` }}></div>
                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="font-serif text-2xl text-maroon mb-4">{prog.title}</h3>
                                <p className="text-gray-600 mb-6 flex-grow">{prog.description}</p>
                                <Link href={`/programmes/${prog.slug}`} className="bg-maroon text-white text-center py-2 px-4 rounded hover:bg-[#6d1b1b] transition-colors w-max">
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Online Courses */}
                <h2 className="font-serif text-3xl text-maroon mb-8 text-center">Online Short Courses</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {onlineCourses.map(course => (
                        <div key={course.slug} className="bg-white border border-gray-100 p-6 rounded hover:shadow-md transition-shadow">
                            <h3 className="font-serif text-xl text-maroon mb-2">{course.title}</h3>
                            <p className="text-gray-500 mb-4">On-Demand • Lifetime Access</p>
                            <div className="flex justify-between items-center mt-auto">
                                <span className="font-bold text-lg">{course.price}</span>
                                <Link href={`/programmes/${course.slug}`} className="text-maroon font-bold text-sm uppercase hover:underline">Enroll Now</Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
