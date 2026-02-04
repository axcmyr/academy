import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-center text-white">
        {/* Background Image Placeholder */}
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('https://placehold.co/1600x900/4a4a4a/white?text=Academy+Hero+Image')" }}
        ></div>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 z-10"></div>

        {/* Content */}
        <div className="relative z-20 max-w-4xl px-4">
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Educating the Next Generation of Muslim Thinkers
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Merging the best of Islamic scholarship with the rigor of Western academia.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/programmes"
              className="bg-maroon border-2 border-maroon text-white px-8 py-3 font-bold uppercase rounded-sm hover:bg-[#6d1b1b] hover:border-[#6d1b1b] transition-colors"
            >
              Our Programmes
            </Link>
            <button
              className="bg-transparent border-2 border-white text-white px-8 py-3 font-bold uppercase rounded-sm hover:bg-white hover:text-maroon transition-colors"
            >
              Watch Video
            </button>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-4xl text-maroon mb-8">Our Mission</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Cambridge Muslim College supports the development of training and Islamic scholarship
            to help meet the many challenges facing Britain today. We are dedicated to
            maintaining a high standard of academic excellence and conducting research
            which contributes to the Muslim community and wider society.
          </p>
        </div>
      </section>

      {/* Programmes Section */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl text-maroon mb-4">Our Programmes</h2>
          <div className="w-16 h-1 bg-gold mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* BA Card */}
          <div className="bg-white rounded shadow-sm hover:shadow-md transition-shadow group">
            <div className="h-60 bg-gray-200 bg-cover bg-center" style={{ backgroundImage: "url('https://placehold.co/600x400/8B2323/white?text=BA+Degree')" }}></div>
            <div className="p-8 flex flex-col h-64">
              <h3 className="font-serif text-2xl text-maroon mb-4">BA (Hons) in Islamic Studies</h3>
              <p className="text-gray-600 mb-6 flex-grow">A comprehensive undergraduate degree validated by the Open University.</p>
              <Link href="/programmes/ba-islamic-studies" className="text-maroon font-bold uppercase text-sm tracking-wide hover:underline mt-auto">Learn More &rarr;</Link>
            </div>
          </div>

          {/* Diploma Card */}
          <div className="bg-white rounded shadow-sm hover:shadow-md transition-shadow group">
            <div className="h-60 bg-gray-200 bg-cover bg-center" style={{ backgroundImage: "url('https://placehold.co/600x400/BAA276/333?text=Diploma')" }}></div>
            <div className="p-8 flex flex-col h-64">
              <h3 className="font-serif text-2xl text-maroon mb-4">Diploma in Islamic Psychology</h3>
              <p className="text-gray-600 mb-6 flex-grow">An innovative programme bridging Islamic tradition with modern psychology.</p>
              <Link href="/programmes/diploma-islamic-psychology" className="text-maroon font-bold uppercase text-sm tracking-wide hover:underline mt-auto">Learn More &rarr;</Link>
            </div>
          </div>

          {/* Research Card */}
          <div className="bg-white rounded shadow-sm hover:shadow-md transition-shadow group">
            <div className="h-60 bg-gray-200 bg-cover bg-center" style={{ backgroundImage: "url('https://placehold.co/600x400/333/white?text=Research')" }}></div>
            <div className="p-8 flex flex-col h-64">
              <h3 className="font-serif text-2xl text-maroon mb-4">Research & Publications</h3>
              <p className="text-gray-600 mb-6 flex-grow">Groundbreaking research addressing contemporary issues and classical studies.</p>
              <Link href="/research" className="text-maroon font-bold uppercase text-sm tracking-wide hover:underline mt-auto">Learn More &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl text-maroon mb-4">Latest News & Events</h2>
          <div className="w-16 h-1 bg-gold mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="flex gap-6 items-start">
            <div className="bg-maroon text-white p-2 text-center min-w-[60px]">
              <span className="block text-2xl font-bold leading-none">15</span>
              <span className="block text-xs uppercase">Oct</span>
            </div>
            <div>
              <h3 className="font-serif text-xl mb-2"><Link href="#" className="hover:text-maroon transition-colors">Applications Open for 2026</Link></h3>
              <p className="text-gray-600 text-sm">We are now accepting applications for our BA and Diploma programmes...</p>
            </div>
          </div>

          <div className="flex gap-6 items-start">
            <div className="bg-maroon text-white p-2 text-center min-w-[60px]">
              <span className="block text-2xl font-bold leading-none">28</span>
              <span className="block text-xs uppercase">Sep</span>
            </div>
            <div>
              <h3 className="font-serif text-xl mb-2"><Link href="#" className="hover:text-maroon transition-colors">New Research Paper</Link></h3>
              <p className="text-gray-600 text-sm">Dr. Ahmed's latest paper on Islamic Psychology is now available...</p>
            </div>
          </div>

          <div className="flex gap-6 items-start">
            <div className="bg-maroon text-white p-2 text-center min-w-[60px]">
              <span className="block text-2xl font-bold leading-none">10</span>
              <span className="block text-xs uppercase">Sep</span>
            </div>
            <div>
              <h3 className="font-serif text-xl mb-2"><Link href="#" className="hover:text-maroon transition-colors">Guest Lecture: Islamic Art</Link></h3>
              <p className="text-gray-600 text-sm">Join us for an evening with renowned calligrapher...</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-maroon text-white py-16 text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl mb-4">Subscribe to our Newsletter</h2>
          <p className="mb-8 opacity-90 max-w-md mx-auto">Stay updated with our latest news, events, and research.</p>
          <form className="flex flex-col md:flex-row gap-4 justify-center max-w-lg mx-auto">
            <input type="email" placeholder="Your email address" className="flex-grow px-4 py-3 rounded text-gray-900 focus:outline-none" required />
            <button type="submit" className="bg-gold text-gray-900 font-bold uppercase px-8 py-3 rounded hover:bg-[#d4b886] transition-colors">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
}
