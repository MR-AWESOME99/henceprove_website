import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const AnnouncementBanner = () => {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="bg-gradient-to-r from-[#DC2626] to-[#B91C1C] text-white relative z-50"
            >
                <div className="container mx-auto px-4 py-3 flex items-center justify-center relative">
                    {/* Centered Content */}
                    <div className="flex items-center gap-4 justify-center flex-wrap">
                        <span className="bg-white/20 px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wider text-white">New</span>
                        <p className="font-medium text-white text-center">
                            ExamSim is live — realistic JEE mocks, instant analytics, faster improvement.
                        </p>
                        <a
                            href="https://examsim.henceprove.com"
                            className="flex items-center gap-2 font-bold px-4 py-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-all group"
                        >
                            Practice now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>

                    {/* Close Button */}
                    <button
                        onClick={() => setIsVisible(false)}
                        className="absolute right-4 text-white/70 hover:text-white transition-colors p-1"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default AnnouncementBanner;
