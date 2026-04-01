import { CheckCircle2 } from 'lucide-react';

const features = [
    {
        title: 'Global expertise',
        description: 'Global expertise in on-lion and comore to adem-rna international autonntities.'
    },
    {
        title: 'Certified specialists',
        description: 'Certified specialists with ectified ocsiers and technology.'
    },
    {
        title: '24/7 support',
        description: '24/7 support provides to support and experimentresc servers.'
    },
    {
        title: 'Secure records',
        description: 'Secure records to ernolte montoara and a record records ht rescutations.'
    }
];

export default function WhyChooseUs() {
    return (
        <section id="about" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-16">
                    Why Choose TDC
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {features.map((feature, index) => (
                        <div key={index} className="flex flex-col items-start">
                            <div className="flex items-center gap-3 mb-4">
                                <CheckCircle2 className="h-6 w-6 text-brand-blue" />
                                <h3 className="text-lg font-bold text-gray-900">{feature.title}</h3>
                            </div>
                            <p className="text-gray-500 text-sm leading-relaxed pl-9">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
