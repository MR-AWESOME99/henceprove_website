import React from 'react';
import { FileText, BarChart, Clock } from 'lucide-react';

const ExamPreparation = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-[#111111] mb-4">
                        Exam Preparation and Simulators
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Practice with the most realistic exam environment available online.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { icon: FileText, title: "JEE Mains & Advanced", desc: "Full-length mock tests with NTA pattern." },
                        { icon: BarChart, title: "NEET UG", desc: "Chapter-wise tests and performance analytics." },
                        { icon: Clock, title: "BITSAT", desc: "Speed and accuracy training modules." }
                    ].map((exam, i) => (
                        <div key={i} className="p-8 border border-[#E5E7EB] rounded-xl transition-all text-center group interaction-hover">
                            <div className="w-14 h-14 bg-[#EFF6FF] rounded-full flex items-center justify-center text-[#2563EB] mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                <exam.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-[#111111] mb-2">{exam.title}</h3>
                            <p className="text-gray-500 text-sm">
                                {exam.desc}
                            </p>
                            <button className="mt-6 text-[#2563EB] font-semibold text-sm hover:underline">
                                Start Practicing
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExamPreparation;
