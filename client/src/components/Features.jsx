import React from 'react';
import { MonitorPlay, Award, Users, FileCheck } from 'lucide-react';

const features = [
    {
        icon: MonitorPlay,
        title: "Expert-Led Video Courses",
        description: "Learn from industry veterans with high-quality, structured video content designed for depth."
    },
    {
        icon: FileCheck,
        title: "Realistic Exam Sims",
        description: "Practice with exam simulators that mirror the actual test environment and difficulty."
    },
    {
        icon: Users,
        title: "Community & Support",
        description: "Join a thriving community of peers and get 24/7 support from our academic team."
    },
    {
        icon: Award,
        title: "Recognized Certification",
        description: "Earn certificates that are valued by top employers and academic institutions worldwide."
    }
];

const Features = () => {
    return (
        <section id="features" className="py-24 bg-gray-50">
            <div className="container mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                        Why Choose Henceprove?
                    </h2>
                    <p className="text-gray-600 text-lg">
                        We don't just teach; we prepare you for success. Our methodology is built on three pillars: Clarity, Practice, and mastery.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="p-8 bg-white border border-[#E5E7EB] rounded-2xl transition-all duration-300 group h-full flex flex-col interaction-hover"
                        >
                            <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center text-[#2563EB] mb-6 group-hover:bg-blue-100 transition-colors">
                                <feature.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
