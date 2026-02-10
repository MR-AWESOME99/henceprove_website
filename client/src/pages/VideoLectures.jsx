import React from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, Eye } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const mockLectures = [
    { id: 1, title: 'Introduction to Python Programming', duration: '45 min', views: 5234, thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=400' },
    { id: 2, title: 'Data Structures Explained', duration: '52 min', views: 4123, thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=400' },
    { id: 3, title: 'Machine Learning Basics', duration: '38 min', views: 6745, thumbnail: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=400' },
    { id: 4, title: 'Web Development Fundamentals', duration: '41 min', views: 3892, thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400' },
    { id: 5, title: 'React Framework Deep Dive', duration: '56 min', views: 5621, thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=400' },
    { id: 6, title: 'Database Design Patterns', duration: '49 min', views: 4234, thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=400' }
];

const VideoLectures = () => {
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
                        <h1 className="text-4xl font-bold text-gray-900 mb-3">Video Lectures</h1>
                        <p className="text-gray-600">Access our comprehensive video lecture library</p>
                    </motion.div>

                    {/* Lectures Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {mockLectures.map((lecture, index) => (
                            <motion.div
                                key={lecture.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -6, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                                className="bg-white border border-gray-200 rounded-xl overflow-hidden cursor-pointer transition-all"
                            >
                                <div className="relative group">
                                    <img
                                        src={lecture.thumbnail}
                                        alt={lecture.title}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                                            <Play className="w-8 h-8 text-[#2563EB] ml-1" />
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4">
                                    <h3 className="font-bold text-gray-900 mb-3">{lecture.title}</h3>
                                    <div className="flex items-center justify-between text-sm text-gray-500">
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" />
                                            <span>{lecture.duration}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Eye className="w-4 h-4" />
                                            <span>{lecture.views.toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default VideoLectures;
