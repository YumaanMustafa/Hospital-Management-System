import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
    return (
        <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-[#F0F9FF] to-[#E6F4EA]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="lg:grid lg:grid-cols-12 lg:gap-8">
                    <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left z-20">
                        <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl lg:leading-[1.1] leading-[1.1]">
                            Advanced Diabetes Care for a <span className="text-gray-900">Healthier Tomorrow</span>
                        </h1>
                        <p className="mt-6 text-base text-gray-600 sm:text-lg md:mt-8 md:text-xl md:max-w-3xl">
                            International patient support and remote monitoring and analysis communication in healthcare.
                        </p>
                        <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Link href="/book-appointment" className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-medium rounded-full text-white bg-brand-blue hover:bg-brand-dark transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                                Book Appointment
                            </Link>
                            <Link href="#learn-more" className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-[#10b981] text-base font-medium rounded-full text-[#10b981] bg-transparent hover:bg-[#10b981] hover:text-white transition-all">
                                Learn More
                            </Link>
                        </div>
                    </div>

                    <div className="mt-16 sm:mt-24 lg:mt-0 lg:col-span-6 relative z-10">
                        <div className="relative w-full h-[400px] lg:h-[500px]">
                            {/* Mint Green Circle Background */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] lg:w-[480px] lg:h-[480px] bg-[#d1fae5] rounded-full mix-blend-multiply opacity-70"></div>

                            {/* Doctor Image Placeholder/Avatar */}
                            <div className="absolute inset-0 flex items-end justify-center">
                                <Image
                                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop"
                                    alt="Doctor holding tablet"
                                    fill
                                    className="object-cover rounded-b-full drop-shadow-2xl"
                                />
                            </div>

                            {/* Floating Cards (UI Mockups) */}
                            <div className="absolute top-10 right-0 lg:-right-10 bg-white p-4 rounded-xl shadow-xl w-64 transform rotate-1 hover:rotate-0 transition-transform cursor-default">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-xs font-semibold">Glucose charts</span>
                                    <span className="text-[10px] text-brand-blue bg-blue-50 px-2 py-0.5 rounded">Biometric</span>
                                </div>
                                <div className="h-16 w-full bg-blue-50/50 rounded flex items-end overflow-hidden">
                                    <svg viewBox="0 0 100 30" className="w-full stroke-brand-blue fill-none stroke-2">
                                        <path d="M0 25 Q 10 20 20 25 T 40 15 T 60 20 T 80 10 T 100 15" />
                                    </svg>
                                </div>
                            </div>

                            <div className="absolute bottom-10 left-0 lg:-left-12 bg-white p-3 rounded-xl shadow-xl flex items-center gap-3 transform -rotate-2 hover:rotate-0 transition-transform cursor-default">
                                <div>
                                    <p className="text-xs font-semibold px-2">Global Patients</p>
                                    <div className="flex -space-x-2 mt-2 px-2">
                                        <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white"></div>
                                        <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white"></div>
                                        <div className="w-8 h-8 rounded-full bg-gray-400 border-2 border-white"></div>
                                        <div className="w-8 h-8 rounded-full bg-gray-500 border-2 border-white flex justify-center items-center text-[10px] text-white font-bold">+</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
