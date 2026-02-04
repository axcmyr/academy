"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Menu, X, User as UserIcon, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user } = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        await signOut(auth);
        router.push("/");
    };

    return (
        <header className="bg-maroon text-white sticky top-0 z-50 shadow-md h-20">
            <div className="container mx-auto px-4 h-full flex justify-between items-center">
                {/* Logo */}
                <div className="text-2xl font-serif font-bold tracking-wider uppercase">
                    <Link href="/">Cambridge Muslim College</Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-6">
                    <ul className="flex gap-6 text-sm uppercase tracking-wide">
                        <li><Link href="/about" className="hover:opacity-80 transition-opacity">About</Link></li>
                        <li><Link href="/programmes" className="hover:opacity-80 transition-opacity">Programmes</Link></li>
                        <li><Link href="/research" className="hover:opacity-80 transition-opacity">Research</Link></li>
                        <li><Link href="/events" className="hover:opacity-80 transition-opacity">News & Events</Link></li>
                    </ul>
                </nav>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <button aria-label="Search" className="hover:opacity-80">
                        <Search size={20} />
                    </button>

                    {user ? (
                        <div className="flex items-center gap-4">
                            <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 uppercase text-sm font-bold">
                                <UserIcon size={18} /> Dashboard
                            </Link>
                            <button onClick={handleLogout} className="text-gold hover:text-white transition-colors" aria-label="Logout">
                                <LogOut size={20} />
                            </button>
                        </div>
                    ) : (
                        <>
                            <Link href="/login" className="hover:opacity-80 uppercase text-sm font-bold">Login</Link>
                            <Link
                                href="/donate"
                                className="bg-gold text-foreground px-6 py-2 font-bold uppercase text-sm rounded-sm hover:bg-[#d4b886] transition-colors"
                            >
                                Donate
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-maroon border-t border-white/10 absolute w-full left-0 top-20 flex flex-col items-center py-4 shadow-lg">
                    <ul className="flex flex-col gap-4 text-center w-full uppercase tracking-wide">
                        <li><Link href="/about" className="block py-2 hover:bg-white/5 w-full" onClick={() => setIsMenuOpen(false)}>About</Link></li>
                        <li><Link href="/programmes" className="block py-2 hover:bg-white/5 w-full" onClick={() => setIsMenuOpen(false)}>Programmes</Link></li>
                        <li><Link href="/research" className="block py-2 hover:bg-white/5 w-full" onClick={() => setIsMenuOpen(false)}>Research</Link></li>
                        <li><Link href="/events" className="block py-2 hover:bg-white/5 w-full" onClick={() => setIsMenuOpen(false)}>News & Events</Link></li>
                        {user ? (
                            <>
                                <li><Link href="/dashboard" className="block py-2 hover:bg-white/5 w-full" onClick={() => setIsMenuOpen(false)}>Dashboard</Link></li>
                                <li><button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="block py-2 w-full text-center">Logout</button></li>
                            </>
                        ) : (
                            <li><Link href="/login" className="block py-2 hover:bg-white/5 w-full" onClick={() => setIsMenuOpen(false)}>Login</Link></li>
                        )}
                        <li><Link href="/donate" className="block py-2 hover:bg-white/5 w-full font-bold text-gold" onClick={() => setIsMenuOpen(false)}>Donate</Link></li>
                    </ul>
                </div>
            )}
        </header>
    );
}
