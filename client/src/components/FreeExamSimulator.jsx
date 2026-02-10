import React from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle } from 'lucide-react';

const FreeExamSimulator = () => {
    return (
        <section className="py-12 md:py-24 bg-white border-t border-[#E5E7EB] relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="bg-[#EFF6FF] rounded-2xl p-6 md:p-16 text-center border border-[#2563EB]/20">
                    <span className="inline-block py-1 px-3 rounded-full bg-white text-[#2563EB] text-xs font-bold uppercase tracking-wider mb-6 shadow-sm border border-[#E5E7EB]">
                        Free Access
                    </span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-[#111111] mb-6">
                        Free Exam Simulator
                    </h2>
                    <p className="text-gray-600 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
                        Experience our premium exam interface for free. No credit card required. Take a 30-minute diagnostic test now.
                    </p>

                    <Link to="/exam-simulator" className="bg-[#2563EB] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#1D4ED8] transition-all transform hover:-translate-y-1 shadow-lg shadow-blue-500/30 flex items-center gap-3 mx-auto w-fit">
                        <PlayCircle className="w-6 h-6" /> Try Simulator for Free
                    </Link>

                    <p className="mt-6 text-sm text-gray-400">
                        Limited time offer for new students.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default FreeExamSimulator;
