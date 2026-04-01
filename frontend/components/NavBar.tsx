import Link from 'next/link';
import { Activity } from 'lucide-react';

export default function NavBar() {
    return (
        <nav className="w-full bg-white bg-opacity-90 backdrop-blur-md fixed top-0 z-50 shadow-[0_2px_10px_rgba(0,0,0,0.05)] border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
                        <Activity className="h-8 w-8 text-brand-blue" />
                        <span className="font-bold text-2xl text-gray-900 tracking-tight">TDC</span>
                    </div>
                    <div className="hidden md:flex space-x-8 items-center">
                        <Link href="/" className="text-brand-blue font-medium border-b-2 border-brand-blue pb-1">Home</Link>
                        <Link href="#services" className="text-gray-500 hover:text-gray-900 transition-colors font-medium pb-1">Services</Link>
                        <Link href="#about" className="text-gray-500 hover:text-gray-900 transition-colors font-medium pb-1">About</Link>
                        <Link href="#contact" className="text-gray-500 hover:text-gray-900 transition-colors font-medium pb-1">Contact</Link>
                    </div>
                    <div className="hidden md:flex items-center">
                        <Link
                            href="/book-appointment"
                            className="bg-brand-blue hover:bg-brand-dark text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                        >
                            Book Appointment
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
