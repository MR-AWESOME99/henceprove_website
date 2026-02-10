import React from 'react';
import { Layers, Zap, Users, Trophy } from 'lucide-react';

const features = [
    {
        icon: Layers,
        title: "Structured Curriculum",
        description: "Step-by-step learning path designed by industry experts."
    },
    {
        icon: Zap,
        title: "Hands-on Projects",
        description: "Apply what you learn with real-world capstone projects."
    },
    {
        icon: Users,
        title: "1-on-1 Mentorship",
        description: "Peronalized guidance to clear doubts and stay on track."
    },
    {
        icon: Trophy,
        title: "Career Support",
        description: "Resume building, mock interviews, and placement assistance."
    }
];

const WhyChooseHence = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-[#111111] mb-6">
                        Why Choose Henceprove?
                    </h2>
                    <p className="text-gray-600">
                        We are committed to providing the highest quality education that bridges the gap between academia and industry.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="p-8 bg-white border border-[#E5E7EB] rounded-2xl transition-all duration-300 group h-full flex flex-col interaction-hover"
                        >
                            <div className="w-12 h-12 bg-[#EFF6FF] rounded-lg flex items-center justify-center text-[#2563EB] mb-6 group-hover:bg-blue-200 transition-colors">
                                <feature.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-[#111111] mb-3">{feature.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseHence;
