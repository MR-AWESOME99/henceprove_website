import React from 'react';
import { Calendar, Clock, CheckCircle } from 'lucide-react';

const bootcamps = [
    {
        title: "Full Stack Web Development",
        duration: "6 Months",
        type: "Live Classes",
        nextBatch: "Starts 15th Aug",
        features: ["MERN Stack", "System Design", "Placement Support"]
    },
    {
        title: "Data Science & AI",
        duration: "8 Months",
        type: "Hybrid",
        nextBatch: "Starts 1st Sep",
        features: ["Python", "TensorFlow", "Real Projects"]
    }
];

const IntensiveBootcamps = () => {
    return (
        <section className="py-24 bg-white border-t border-[#E5E7EB]">
            <div className="container mx-auto px-6">
                <div className="mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-[#111111] mb-6">
                        Intensive Boot Camps
                    </h2>
                    <p className="text-gray-600 max-w-2xl">
                        Rigorous, career-focused training programs with guaranteed placement support.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {bootcamps.map((camp, index) => (
                        <div key={index} className="flex flex-col md:flex-row bg-white border border-[#E5E7EB] rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
                            <div className="bg-[#FAFAFA] w-full md:w-1/3 flex items-center justify-center p-8">
                                <div className="text-center">
                                    <h4 className="font-bold text-[#2563EB] text-xl mb-1">{camp.duration}</h4>
                                    <span className="text-gray-500 text-sm">Duration</span>
                                </div>
                            </div>
                            <div className="p-8 w-full md:w-2/3">
                                <div className="inline-block px-3 py-1 bg-[#EFF6FF] text-[#2563EB] text-xs font-bold rounded-full mb-4">
                                    {camp.type}
                                </div>
                                <h3 className="text-2xl font-bold text-[#111111] mb-4">{camp.title}</h3>

                                <div className="space-y-3 mb-8">
                                    {camp.features.map((feat, i) => (
                                        <div key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                                            <CheckCircle className="w-4 h-4 text-[#2563EB]" /> {feat}
                                        </div>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-6">
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <Calendar className="w-4 h-4" /> {camp.nextBatch}
                                    </div>
                                    <button className="text-[#2563EB] font-bold text-sm hover:underline">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IntensiveBootcamps;
