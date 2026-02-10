import React from 'react';
import { BookOpen, Download, FileText, Video, BarChart, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';

const resources = [
    { type: "PDF Notes", count: "500+", icon: FileText, link: "/pdf-notes" },
    { type: "Video Lectures", count: "1200+", icon: Video, link: "/video-lectures" },
    { type: "Practice Questions", count: "10k+", icon: BookOpen, link: "/practice-questions" },
    { type: "Performance Analytics", count: "Real-time", icon: BarChart, link: "/account" },
    { type: "Previous Year Papers", count: "10 Years", icon: Download, link: "/pdf-notes" },
    { type: "Shortcut Techniques", count: "100+", icon: Lightbulb, link: "/video-lectures" },
];

const StudyMaterial = () => {
    return (
        <section className="py-24 bg-[#FAFAFA]">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl lg:text-4xl font-bold text-[#111111] mb-4">
                            Study Material and Resources
                        </h2>
                        <p className="text-gray-600 max-w-xl">
                            Comprehensive library of resources curated by top rankers.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {resources.map((res, index) => (
                        <Link key={index} to={res.link} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm transition-all duration-300 flex flex-col items-center text-center group interaction-hover">
                            <div className="w-10 h-10 bg-[#FAFAFA] rounded-lg flex items-center justify-center text-gray-600 mb-4 group-hover:bg-blue-100 group-hover:text-[#2563EB] transition-colors">
                                <res.icon className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-[#111111] text-lg">{res.type}</h3>
                            <p className="text-gray-500 text-sm">{res.count}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StudyMaterial;
