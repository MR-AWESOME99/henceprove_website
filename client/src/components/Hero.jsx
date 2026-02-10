import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    const imageRef = useRef(null);
    const [isHovering, setIsHovering] = useState(false);
    const [displayedText, setDisplayedText] = useState('');
    const fullText = 'Hands-on Learning.';

    // Typewriter effect
    useEffect(() => {
        let currentIndex = 0;
        const typingInterval = setInterval(() => {
            if (currentIndex <= fullText.length) {
                setDisplayedText(fullText.slice(0, currentIndex));
                currentIndex++;
            } else {
                clearInterval(typingInterval);
            }
        }, 80);

        return () => clearInterval(typingInterval);
    }, []);

    // Mouse position for parallax
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring animation
    const springConfig = { damping: 20, stiffness: 100 };
    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), springConfig);
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), springConfig);

    const handleMouseMove = (e) => {
        if (!imageRef.current) return;
        const rect = imageRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXRelative = e.clientX - rect.left;
        const mouseYRelative = e.clientY - rect.top;

        const xPct = (mouseXRelative / width) - 0.5;
        const yPct = (mouseYRelative / height) - 0.5;

        mouseX.set(xPct);
        mouseY.set(yPct);
    };

    return (
        <section className="bg-gradient-to-b from-[#F7F9FC] to-white pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden relative">
            {/* Subtle background decoration */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#EFF6FF] rounded-full blur-3xl opacity-30 -z-10" />

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

                {/* Left: Text Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="order-2 lg:order-1 space-y-6"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="inline-block px-4 py-1.5 bg-white border border-[#2563EB]/20 rounded-full text-[#2563EB] text-xs font-bold uppercase tracking-wider shadow-sm"
                    >
                        India's Bespoke Learning Platform
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-4xl lg:text-6xl font-bold text-[#111111] leading-tight tracking-tight"
                    >
                        Build your career with{' '}
                        <span className="text-[#2563EB]">
                            {displayedText}
                            <motion.span
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{ duration: 0.8, repeat: Infinity }}
                                className="inline-block w-0.5 h-10 lg:h-14 bg-[#2563EB] ml-1 align-middle"
                            />
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-lg text-gray-600 leading-relaxed max-w-xl"
                    >
                        Structured curriculum, expert mentorship, and real-world projects designed to take you from beginner to professional.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-wrap items-center gap-4 pt-2"
                    >
                        <Link to="/courses">
                            <motion.button
                                whileHover={{ scale: 1.05, boxShadow: "0 10px 40px -10px rgba(37, 99, 235, 0.4)" }}
                                whileTap={{ scale: 0.98 }}
                                className="bg-[#2563EB] text-white px-8 py-3.5 rounded-lg font-semibold text-sm hover:bg-[#1D4ED8] transition-all shadow-lg shadow-[#2563EB]/25"
                            >
                                Explore All Courses
                            </motion.button>
                        </Link>

                        <Link to="/courses">
                            <motion.button
                                whileHover={{ x: 5 }}
                                className="text-[#111111] font-semibold text-sm flex items-center gap-2 hover:text-[#2563EB] transition-colors px-4 py-3"
                            >
                                View Bootcamps <ArrowRight className="w-4 h-4" />
                            </motion.button>
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Right: Floating Glass Card Image */}
                <motion.div
                    ref={imageRef}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    onMouseMove={handleMouseMove}
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => {
                        setIsHovering(false);
                        mouseX.set(0);
                        mouseY.set(0);
                    }}
                    className="order-1 lg:order-2 relative"
                    style={{ perspective: "1000px" }}
                >
                    <motion.div
                        animate={{
                            y: isHovering ? 0 : [-5, -15, -5],
                        }}
                        style={{
                            rotateX,
                            rotateY,
                        }}
                        transition={{
                            y: {
                                repeat: Infinity,
                                duration: 4,
                                ease: "easeInOut"
                            }
                        }}
                        className="relative"
                    >
                        {/* Glass Card Wrapper */}
                        <div className="relative rounded-2xl overflow-hidden shadow-premium border border-white/50 bg-white/80 backdrop-blur-sm p-2">
                            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-gray-100">
                                <motion.img
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.6 }}
                                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2000&auto=format&fit=crop"
                                    alt="University Students Learning"
                                    className="w-full h-full object-cover"
                                    loading="eager"
                                    onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2000&auto=format&fit=crop"; }}
                                />
                            </div>
                        </div>

                        {/* Floating accent */}
                        <motion.div
                            animate={{
                                y: [0, 10, 0],
                                rotate: [0, 2, 0]
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 5,
                                ease: "easeInOut"
                            }}
                            className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] rounded-2xl -z-10 opacity-20 blur-xl"
                        />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
