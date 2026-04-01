import Link from 'next/link';
import { Activity, Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
    return (
        <footer id="contact" className="bg-white pt-16 pb-8 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* CTA Banner inside footer section */}
                <div className="bg-brand-blue rounded-3xl p-10 md:p-14 mb-20 text-center text-white relative overflow-hidden shadow-xl">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-bold mb-8">
                            Ready to manage your diabetes globally?<br />Get in touch today!
                        </h2>
                        <Link
                            href="/book-appointment"
                            className="inline-block bg-white text-brand-blue px-8 py-3 rounded-full font-bold hover:bg-gray-50 transition-colors shadow-md"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <Activity className="h-6 w-6 text-brand-blue" />
                            <span className="font-bold text-xl text-gray-900">TDC</span>
                        </div>
                        <p className="text-sm font-semibold text-gray-900 mb-2">Global contact info</p>
                        <ul className="text-sm text-gray-500 space-y-2">
                            <li>info@tdcdiabees.com</li>
                            <li>+1 (990) 227 7890</li>
                            <li>www.nunoists.com</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Services</h4>
                        <ul className="text-sm text-gray-500 space-y-3">
                            <li>Back claners</li>
                            <li>Sexma/modtnsls</li>
                            <li>Privacy Policy</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Links</h4>
                        <ul className="text-sm text-gray-500 space-y-3">
                            <li>About</li>
                            <li>Privacy</li>
                            <li>Contact Us</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Social media</h4>
                        <div className="flex gap-4">
                            <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-brand-blue hover:text-white transition-colors">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-brand-blue hover:text-white transition-colors">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-brand-blue hover:text-white transition-colors">
                                <Linkedin className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-brand-blue hover:text-white transition-colors">
                                <Youtube className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
                    <p>© TDC</p>
                    <p>Nic Metior</p>
                </div>
            </div>
        </footer>
    );
}
