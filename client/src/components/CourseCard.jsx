import React, { useState } from 'react';
import { Star, Users, ArrowRight, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CourseCard = ({ course, variant = 'default' }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            initial="rest"
            whileHover="hover"
            animate="rest"
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className={`group relative bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden flex flex-col h-full shadow-sm hover:shadow-xl transition-all duration-300 ${variant === 'default' ? 'interaction-hover' : ''
                }`}
        >
            {/* Fill-on-hover background (Only for Popular variant) */}
            {variant === 'popular' && (
                <motion.div
                    variants={{
                        rest: { scaleY: 0 },
                        hover: { scaleY: 1 }
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="absolute inset-0 bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] origin-bottom z-0"
                />
            )}

            <div className="relative z-10 flex flex-col h-full">
                <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold shadow-sm uppercase tracking-wide transition-all duration-300 ${variant === 'popular' && isHovered
                            ? 'bg-white text-[#2563EB]'
                            : 'bg-white/95 backdrop-blur-md text-[#2563EB] border border-gray-100'
                        }`}>
                        {course.category}
                    </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                    <h3 className={`text-xl font-bold leading-tight transition-colors duration-300 line-clamp-2 mb-3 ${variant === 'popular' && isHovered ? 'text-white' : 'text-[#111111]'
                        }`}>
                        {course.title}
                    </h3>

                    <p className={`text-sm mb-6 line-clamp-2 transition-colors duration-300 ${variant === 'popular' && isHovered ? 'text-white/90' : 'text-gray-600'
                        }`}>
                        {course.description}
                    </p>

                    <div className={`flex items-center gap-4 text-sm mb-6 border-b pb-6 transition-all duration-300 mt-auto ${variant === 'popular' && isHovered ? 'border-white/30 text-white/90' : 'border-[#E5E7EB] text-gray-500'
                        }`}>
                        <div className="flex items-center gap-1">
                            <Star className={`w-4 h-4 transition-colors duration-300 ${variant === 'popular' && isHovered ? 'fill-white text-white' : 'fill-amber-400 text-amber-400'
                                }`} />
                            <span className={`font-bold transition-colors duration-300 ${variant === 'popular' && isHovered ? 'text-white' : 'text-[#111111]'
                                }`}>{course.rating}</span>
                        </div>
                        <div className="flex items-center gap-1 font-medium">
                            <Users className="w-4 h-4" />
                            <span>1.2k+</span>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className={`text-2xl font-bold transition-colors duration-300 ${variant === 'popular' && isHovered ? 'text-white' : 'text-[#111111]'
                            }`}>
                            ₹{course.price.toLocaleString()}
                        </span>
                        <Link
                            to={`/course/${course._id}`}
                            className={`font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all ${variant === 'popular' && isHovered
                                    ? 'text-white underline decoration-2 underline-offset-4'
                                    : 'text-[#2563EB] hover:underline decoration-2 underline-offset-4'
                                }`}
                        >
                            View Details <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default CourseCard;
