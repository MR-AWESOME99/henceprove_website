import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { User, Settings, BookOpen, LogOut, Award, Clock } from 'lucide-react';

const Account = () => {
    return (
        <div className="min-h-screen bg-[#FAFAFA]">
            <Navbar />

            <div className="container mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold text-[#111111] mb-8">My Dashboard</h1>

                <div className="grid lg:grid-cols-4 gap-8">
                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
                            <div className="text-center mb-6">
                                <div className="w-20 h-20 bg-[#EFF6FF] rounded-full mx-auto flex items-center justify-center text-[#2563EB] mb-4">
                                    <User className="w-10 h-10" />
                                </div>
                                <h3 className="font-bold text-lg">Student Name</h3>
                                <p className="text-sm text-gray-500">student@example.com</p>
                            </div>

                            <nav className="space-y-2">
                                <button className="w-full flex items-center gap-3 px-4 py-3 bg-[#EFF6FF] text-[#2563EB] font-medium rounded-lg transition-colors">
                                    <BookOpen className="w-5 h-5" /> My Courses
                                </button>
                                <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 font-medium rounded-lg transition-colors">
                                    <Award className="w-5 h-5" /> Certificates
                                </button>
                                <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 font-medium rounded-lg transition-colors">
                                    <Settings className="w-5 h-5" /> Settings
                                </button>
                                <div className="border-t border-gray-100 my-2 pt-2">
                                    <button className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 font-medium rounded-lg transition-colors">
                                        <LogOut className="w-5 h-5" /> Sign Out
                                    </button>
                                </div>
                            </nav>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3 space-y-8">
                        {/* Stats Row */}
                        <div className="grid md:grid-cols-3 gap-6">
                            {[
                                { label: "Courses Enrolled", value: "4", icon: BookOpen },
                                { label: "Hours Learned", value: "28", icon: Clock },
                                { label: "Completed", value: "2", icon: Award },
                            ].map((stat, i) => (
                                <div key={i} className="bg-white p-6 rounded-xl border border-[#E5E7EB] shadow-sm flex items-center gap-4">
                                    <div className="w-12 h-12 bg-[#EFF6FF] rounded-lg flex items-center justify-center text-[#2563EB]">
                                        <stat.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">{stat.label}</p>
                                        <h4 className="text-2xl font-bold text-[#111111]">{stat.value}</h4>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Recent Activity / Enrolled Courses */}
                        <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm p-8">
                            <h2 className="text-xl font-bold text-[#111111] mb-6">Enrolled Courses</h2>

                            <div className="space-y-6">
                                {[
                                    { title: "Complete Python Bootcamp", progress: 75, lastAccessed: "2 days ago" },
                                    { title: "React - The Complete Guide", progress: 30, lastAccessed: "5 hours ago" },
                                ].map((course, i) => (
                                    <div key={i} className="border border-[#E5E7EB] rounded-lg p-6 hover:shadow-md transition-shadow">
                                        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4">
                                            <h3 className="font-bold text-gray-900">{course.title}</h3>
                                            <span className="text-xs text-gray-500">Last accessed {course.lastAccessed}</span>
                                        </div>
                                        <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                                            <div
                                                className="bg-[#2563EB] h-2 rounded-full transition-all duration-500"
                                                style={{ width: `${course.progress}%` }}
                                            ></div>
                                        </div>
                                        <p className="text-sm text-gray-600 text-right">{course.progress}% Complete</p>

                                        <div className="mt-4 text-right">
                                            <button className="text-[#2563EB] font-semibold text-sm hover:underline">
                                                Continue Learning
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Account;
