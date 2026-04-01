import AppointmentForm from '@/components/AppointmentForm';
import { Activity } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
    title: 'Book Appointment - TDC',
    description: 'Book your international diabetes care appointment securely.',
};

export default function BookAppointmentPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#e0f2fe] via-[#f0f9ff] to-[#f8fafc] flex flex-col items-center justify-center py-12 relative overflow-hidden">

            {/* Abstract Background Shapes matching form.png vibe */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-gradient-to-bl from-white to-transparent opacity-60 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-gradient-to-tr from-blue-50 to-transparent opacity-60 rounded-full blur-3xl pointer-events-none"></div>

            <div className="w-full max-w-7xl mx-auto px-4 absolute top-6 flex justify-between items-center z-20">
                <Link href="/" className="flex items-center gap-2 px-2 py-1 bg-white/50 rounded-lg hover:bg-white transition-colors cursor-pointer backdrop-blur-sm">
                    <Activity className="h-6 w-6 text-brand-blue" />
                    <span className="font-bold text-xl text-gray-900 tracking-tight">TDC</span>
                </Link>
            </div>

            <AppointmentForm />
        </div>
    );
}
