import Link from "next/link";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#222] text-white py-16 text-sm">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* Column 1: Address */}
                    <div className="space-y-4">
                        <h3 className="text-gold font-serif text-lg mb-6">Cambridge Muslim College</h3>
                        <p className="leading-relaxed text-gray-400">
                            14 St Paul's Road<br />
                            Cambridge<br />
                            CB1 2EZ<br />
                            United Kingdom
                        </p>
                        <p className="text-gray-400">
                            +44 (0) 1223 355 235<br />
                            info@cambridgemuslimcollege.ac.uk
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="space-y-4">
                        <h3 className="text-gold font-serif text-lg mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
                            <li><Link href="/vacancies" className="text-gray-400 hover:text-white transition-colors">Vacancies</Link></li>
                            <li><Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Social */}
                    <div className="space-y-4">
                        <h3 className="text-gold font-serif text-lg mb-6">Connect With Us</h3>
                        <div className="flex gap-4">
                            <Link href="#" className="w-9 h-9 bg-[#333] flex items-center justify-center rounded-full hover:bg-gold hover:text-[#333] transition-colors">
                                <Facebook size={18} />
                            </Link>
                            <Link href="#" className="w-9 h-9 bg-[#333] flex items-center justify-center rounded-full hover:bg-gold hover:text-[#333] transition-colors">
                                <Twitter size={18} />
                            </Link>
                            <Link href="#" className="w-9 h-9 bg-[#333] flex items-center justify-center rounded-full hover:bg-gold hover:text-[#333] transition-colors">
                                <Instagram size={18} />
                            </Link>
                            <Link href="#" className="w-9 h-9 bg-[#333] flex items-center justify-center rounded-full hover:bg-gold hover:text-[#333] transition-colors">
                                <Youtube size={18} />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-[#444] pt-8 text-center text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Cambridge Muslim College. Charity Reg. No. 1137219</p>
                </div>
            </div>
        </footer>
    );
}
