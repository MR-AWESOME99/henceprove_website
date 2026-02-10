import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const mockNotes = [
    { id: 1, title: 'Python Basics - Complete Guide', subject: 'Programming', pages: 45, downloads: 1234 },
    { id: 2, title: 'Data Structures & Algorithms', subject: 'Programming', pages: 78, downloads: 2341 },
    { id: 3, title: 'Machine Learning Fundamentals', subject: 'Data Science', pages: 92, downloads: 3421 },
    { id: 4, title: 'Web Development Guide', subject: 'Web Development', pages: 56, downloads: 1829 },
    { id: 5, title: 'Database Management Systems', subject: 'Programming', pages: 67, downloads: 1523 },
    { id: 6, title: 'React Complete Notes', subject: 'Web Development', pages: 54, downloads: 2145 }
];

const PDFNotes = () => {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <section className="py-12 md:py-16 bg-gradient-to-b from-[#F7F9FC] to-white">
                <div className="container mx-auto px-6">
                    <Link to="/" className="text-[#2563EB] hover:underline mb-4 inline-block">← Back to Home</Link>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <h1 className="text-4xl font-bold text-gray-900 mb-3">PDF Notes Library</h1>
                        <p className="text-gray-600">Download comprehensive study notes for all your courses</p>
                    </motion.div>

                    {/* Search Bar */}
                    <div className="mb-8">
                        <div className="relative max-w-2xl">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search notes..."
                                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                            />
                        </div>
                    </div>

                    {/* Notes Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {mockNotes.map((note, index) => (
                            <motion.div
                                key={note.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -6, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                                className="bg-white border border-gray-200 rounded-xl p-6 cursor-pointer transition-all"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className="w-12 h-12 bg-[#EFF6FF] rounded-lg flex items-center justify-center">
                                        <FileText className="w-6 h-6 text-[#2563EB]" />
                                    </div>
                                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{note.subject}</span>
                                </div>
                                <h3 className="font-bold text-gray-900 mb-2">{note.title}</h3>
                                <div className="flex items-center justify-between text-sm text-gray-500">
                                    <span>{note.pages} pages</span>
                                    <div className="flex items-center gap-1">
                                        <Download className="w-4 h-4" />
                                        <span>{note.downloads}</span>
                                    </div>
                                </div>
                                <button className="mt-4 w-full bg-[#2563EB] text-white py-2 rounded-lg font-semibold hover:bg-[#1D4ED8] transition-colors">
                                    Download PDF
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default PDFNotes;
