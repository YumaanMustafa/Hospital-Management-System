import { Stethoscope, Apple, Video, Activity } from 'lucide-react';

const services = [
    {
        title: 'Diabetes management',
        description: 'Management near diabetes management, enhance diabetes management.',
        icon: Stethoscope,
        color: 'text-blue-500',
        bg: 'bg-blue-50'
    },
    {
        title: 'Diet planning',
        description: 'Plan nsananc erments, and monitors normates your borin diet planning.',
        icon: Apple,
        color: 'text-green-500',
        bg: 'bg-green-50'
    },
    {
        title: 'Tele-consultation',
        description: 'Tele-consultation site and remote monitory to your consect eneangment.',
        icon: Video,
        color: 'text-purple-500',
        bg: 'bg-purple-50'
    },
    {
        title: 'Monitoring & follow-up',
        description: 'Monitoring & follow-up to evaluate diabetes, monitoring, and follow-up.',
        icon: Activity,
        color: 'text-teal-500',
        bg: 'bg-teal-50'
    }
];

export default function Services() {
    return (
        <section id="services" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-12">Services</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] transition-shadow border border-gray-50 flex flex-col"
                        >
                            <div className={`w-14 h-14 rounded-2xl ${service.bg} flex items-center justify-center mb-6`}>
                                <service.icon className={`h-7 w-7 ${service.color}`} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed flex-grow">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
