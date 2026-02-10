import React from 'react';
import { ArrowRight, BarChart2, Clock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const ExamPrep = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto grid lg:grid-cols-2 gap-16 items-center">

                <div className="order-2 lg:order-1">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
                        <img
                            src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1000"
                            alt="Exam Environment"
                            className="w-full h-auto"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md p-6 border-t border-gray-200">
                            <div className="flex justify-between items-center mb-4">
                                <span className="font-bold text-gray-900">Latest Performance</span>
                                <span className="text-green-600 font-bold">+15% vs last week</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                                <div className="bg-green-500 h-2 rounded-full w-[85%]"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="order-1 lg:order-2">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="w-8 h-1 bg-brand-indigo rounded-full"></span>
                        <span className="text-brand-indigo font-bold uppercase tracking-wider text-sm">Exam Simulators</span>
                    </div>

                    <h2 className="text-4xl font-bold text-gray-900 mb-6">
                        Experience exams before <br />you actually take them.
                    </h2>

                    <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                        Our AI-driven exam simulators replicate the actual difficulty, timing, and pressure of real exams. Get instant analytics to identify your weak spots.
                    </p>

                    <div className="space-y-6 mb-10">
                        {[
                            { icon: Clock, title: "Real-time Simulation", desc: "Exact timing and pattern as the real exam." },
                            { icon: BarChart2, title: "Deep Analytics", desc: "Question-wise precision analysis and improvement plan." },
                            { icon: CheckCircle, title: "All India Ranking", desc: "Compete with thousands of aspirants nationwide." },
                        ].map((item, i) => (
                            <div key={i} className="flex gap-4">
                                <div className="p-3 bg-gray-100 text-gray-700 rounded-lg h-fit">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-lg">{item.title}</h4>
                                    <p className="text-gray-500">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Link to="/exam-prep" className="btn-primary inline-flex items-center gap-2">
                        Start Free Mock Test <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ExamPrep;
