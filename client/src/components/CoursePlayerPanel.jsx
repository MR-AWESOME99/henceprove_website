import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

const CoursePlayerPanel = ({ isOpen, onClose, lesson, onNext, onPrev }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
                    />

                    {/* Slide-in Panel */}
                    <motion.div
                        initial={{ x: '100%', scale: 0.98 }}
                        animate={{ x: 0, scale: 1 }}
                        exit={{ x: '100%', scale: 0.98 }}
                        transition={{
                            duration: 0.35,
                            ease: [0.22, 1, 0.36, 1]
                        }}
                        className="fixed right-0 top-0 h-full w-full lg:w-[70%] bg-white shadow-2xl z-[70] overflow-hidden flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-white">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 line-clamp-1">{lesson?.title || 'Course Lesson'}</h2>
                                <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" /> {lesson?.duration}
                                    </span>
                                    <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded font-medium">Video Lesson</span>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-gray-100 rounded-full transition-colors group"
                            >
                                <X className="w-6 h-6 text-gray-400 group-hover:text-gray-900" />
                            </button>
                        </div>

                        {/* Player Area */}
                        <div className="flex-1 bg-black overflow-y-auto">
                            <div className="w-full aspect-video bg-black relative">
                                {lesson?.videoUrl ? (
                                    <iframe
                                        src={lesson.videoUrl}
                                        title={lesson.title}
                                        className="w-full h-full"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center text-white/50 gap-4">
                                        <Play className="w-16 h-16 opacity-20" />
                                        <p>Video content unavailable for this preview</p>
                                    </div>
                                )}
                            </div>

                            {/* Info Area */}
                            <div className="p-8 max-w-4xl mx-auto">
                                <h3 className="text-2xl font-bold text-white mb-4">About this lesson</h3>
                                <p className="text-gray-400 leading-relaxed text-lg">
                                    Learn deep-dive concepts in this comprehensive video tutorial by @CodeWithAmer.
                                    This lesson covers practical implementation and best practices used in high-performance environments.
                                </p>

                                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                        <h4 className="text-white font-bold mb-2">Key Takeaways</h4>
                                        <ul className="space-y-2 text-gray-400 text-sm">
                                            <li className="flex items-center gap-2">• Core principles and foundation</li>
                                            <li className="flex items-center gap-2">• Real-world application tips</li>
                                            <li className="flex items-center gap-2">• Performance optimization tricks</li>
                                        </ul>
                                    </div>
                                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                        <h4 className="text-white font-bold mb-2">Resources</h4>
                                        <button className="text-blue-400 hover:text-blue-300 text-sm font-medium underline">
                                            Download lesson notes (PDF)
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Navigation Footer */}
                        <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
                            <button
                                onClick={onPrev}
                                className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-gray-600 hover:text-[#2563EB] transition-colors"
                            >
                                <ChevronLeft className="w-4 h-4" /> Previous Lesson
                            </button>
                            <button
                                onClick={onNext}
                                className="flex items-center gap-2 px-6 py-2 bg-[#2563EB] text-white rounded-lg font-bold hover:bg-[#1D4ED8] transition-all"
                            >
                                Next Lesson <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CoursePlayerPanel;
