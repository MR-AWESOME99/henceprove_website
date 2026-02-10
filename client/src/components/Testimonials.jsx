import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
    {
        name: "Aditya Sharma",
        role: "SDE I at Amazon",
        content: "The immersive learning experience at Henceprove helped me crack my Amazon interview. The projects were challenging and exactly what I needed to build real-world skills. The mentorship program was outstanding and gave me confidence to tackle complex problems. Every single day, I use concepts I learned here in my current role. The curriculum is thoughtfully designed to bridge the gap between theory and practice, preparing students not just for interviews but for actual professional work.",
        image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200"
    },
    {
        name: "Priya Patel",
        role: "Data Scientist at Microsoft",
        content: "I switched from a non-tech background to Data Science in 6 months. The mentors were incredibly supportive and the curriculum is top-notch. What stood out most was the personalized attention and real industry projects that made learning practical. The structured pathway helped me transition smoothly, and now I'm working on machine learning models at Microsoft. I never thought this was possible until I joined Henceprove.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
    },
    {
        name: "Rahul Verma",
        role: "Frontend Dev at Swiggy",
        content: "The React & System Design course is a game changer. I learned patterns that I use daily in my job. Highly recommended! The instructors not only taught the syntax but explained the reasoning behind architectural decisions. This deep understanding helped me contribute meaningfully to my team from day one. The practical approach with live projects made all the difference.",
        image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"
    },
    {
        name: "Neha Singh",
        role: "Backend Engineer at Flipkart",
        content: "Henceprove's intensive bootcamp transformed my career trajectory. The focus on system design and scalable architectures prepared me for real-world challenges at Flipkart. The community support even after graduation shows how invested they are in student success.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
    }
];

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const slideVariants = {
        enter: (direction) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0
        })
    };

    const swipeConfidenceThreshold = 10000;
    const swipePower = (offset, velocity) => {
        return Math.abs(offset) * velocity;
    };

    const paginate = (newDirection) => {
        setDirection(newDirection);
        setCurrentIndex((prevIndex) => {
            let nextIndex = prevIndex + newDirection;
            if (nextIndex < 0) nextIndex = testimonials.length - 1;
            if (nextIndex >= testimonials.length) nextIndex = 0;
            return nextIndex;
        });
    };

    // Auto-play
    useEffect(() => {
        const timer = setInterval(() => {
            paginate(1);
        }, 8000);
        return () => clearInterval(timer);
    }, [currentIndex]);

    return (
        <section className="py-16 md:py-24 bg-gradient-to-b from-white to-[#F7F9FC] border-t border-[#E5E7EB] overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4 text-[#111111]"
                    >
                        Student Success Stories
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-600 text-lg max-w-2xl mx-auto"
                    >
                        Join thousands of students who have transformed their careers with our methodology.
                    </motion.p>
                </div>

                {/* Large Editorial Testimonial Card */}
                <div className="relative max-w-5xl mx-auto">
                    <AnimatePresence initial={false} custom={direction} mode="wait">
                        <motion.div
                            key={currentIndex}
                            custom={direction}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                x: { type: "spring", stiffness: 300, damping: 30 },
                                opacity: { duration: 0.2 }
                            }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={1}
                            onDragEnd={(e, { offset, velocity }) => {
                                const swipe = swipePower(offset.x, velocity.x);
                                if (swipe < -swipeConfidenceThreshold) {
                                    paginate(1);
                                } else if (swipe > swipeConfidenceThreshold) {
                                    paginate(-1);
                                }
                            }}
                            className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100 relative"
                        >
                            {/* Quote Icon */}
                            <div className="absolute top-8 md:top-12 right-8 md:right-12 text-[#EFF6FF]">
                                <Quote className="w-16 h-16 md:w-20 md:h-20 fill-current" />
                            </div>

                            {/* Testimonial Content */}
                            <div className="relative z-10 max-w-3xl">
                                <div className="mb-8">
                                    <p className="text-gray-700 text-lg md:text-xl leading-relaxed font-normal italic">
                                        "{testimonials[currentIndex].content}"
                                    </p>
                                </div>

                                {/* Student Info */}
                                <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                                    <img
                                        src={testimonials[currentIndex].image}
                                        alt={testimonials[currentIndex].name}
                                        className="w-16 h-16 rounded-full object-cover border-2 border-[#2563EB]/20"
                                    />
                                    <div>
                                        <h4 className="font-bold text-[#111111] text-lg">
                                            {testimonials[currentIndex].name}
                                        </h4>
                                        <p className="text-sm text-[#2563EB] font-medium">
                                            {testimonials[currentIndex].role}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Arrows */}
                    <motion.button
                        whileHover={{ scale: 1.1, backgroundColor: "#2563EB" }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => paginate(-1)}
                        className="absolute left-0 md:-left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-600 hover:text-white transition-colors z-10"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.1, backgroundColor: "#2563EB" }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => paginate(1)}
                        className="absolute right-0 md:-right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-600 hover:text-white transition-colors z-10"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </motion.button>

                    {/* Dots Navigation */}
                    <div className="flex justify-center gap-2 mt-8">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    setDirection(index > currentIndex ? 1 : -1);
                                    setCurrentIndex(index);
                                }}
                                className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex
                                        ? 'w-8 bg-[#2563EB]'
                                        : 'w-2 bg-gray-300 hover:bg-gray-400'
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
