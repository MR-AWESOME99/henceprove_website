import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { PlayCircle, Clock, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const ExamSimulator = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            {/* Hero Section */}
            <div className="bg-[#1D4ED8] text-white py-20">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Real Exam Simulator
                    </h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
                        Experience the actual exam interface. Practice with full-length mock tests, chapter-wise quizzes, and get detailed analytics.
                    </p>
                    <button className="bg-white text-[#2563EB] px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg inline-flex items-center gap-2">
                        <PlayCircle className="w-5 h-5" /> Start Free Mock Test
                    </button>
                </div>
            </div>

            {/* Features Info */}
            <div className="container mx-auto px-6 py-16">
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {[
                        { icon: Clock, title: "Real-time Timer", desc: "Simulate exam pressure with actual countdown timers." },
                        { icon: FileText, title: "Latest Pattern", desc: "Questions based on the most recent exam syllabus and pattern." },
                        { icon: CheckCircle, title: "Detailed Analysis", desc: "Get in-depth performance reports and improvement suggestions." }
                    ].map((feature, i) => (
                        <div key={i} className="bg-white p-8 rounded-xl border border-[#E5E7EB] shadow-sm text-center">
                            <div className="w-14 h-14 bg-[#EFF6FF] rounded-full flex items-center justify-center text-[#2563EB] mx-auto mb-6">
                                <feature.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-[#111111] mb-2">{feature.title}</h3>
                            <p className="text-gray-600">{feature.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Available Tests */}
                <h2 className="text-3xl font-bold text-[#111111] mb-8">Available Tests</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { title: "JEE Mains Full Mock 1", questions: 90, time: "180 mins", difficulty: "Hard" },
                        { title: "NEET UG Biology Sectional", questions: 90, time: "60 mins", difficulty: "Medium" },
                        { title: "BITSAT Logical Reasoning", questions: 30, time: "45 mins", difficulty: "Easy" },
                        { title: "JEE Advanced Paper 1", questions: 54, time: "180 mins", difficulty: "Expert" },
                        { title: "Chemistry: Organic Full Syllabus", questions: 30, time: "60 mins", difficulty: "Medium" },
                        { title: "Physics: Mechanics Module", questions: 25, time: "60 mins", difficulty: "Hard" }
                    ].map((test, i) => (
                        <div key={i} className="bg-white p-6 rounded-xl border border-[#E5E7EB] hover:shadow-lg transition-all group">
                            <div className="flex justify-between items-start mb-4">
                                <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${test.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                                        test.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-red-100 text-red-700'
                                    }`}>
                                    {test.difficulty}
                                </span>
                                <AlertCircle className="w-5 h-5 text-gray-400" />
                            </div>
                            <h3 className="text-lg font-bold text-[#111111] mb-2 group-hover:text-[#2563EB] transition-colors">{test.title}</h3>
                            <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                                <span className="flex items-center gap-1"><FileText className="w-4 h-4" /> {test.questions} Qs</span>
                                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {test.time}</span>
                            </div>
                            <button className="w-full py-2 border border-[#2563EB] text-[#2563EB] font-semibold rounded-lg hover:bg-[#EFF6FF] transition-colors">
                                Start Test
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default ExamSimulator;
