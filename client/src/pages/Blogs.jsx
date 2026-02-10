import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const blogs = [
    {
        id: 1,
        title: "How to Crack JEE Advanced 2026: A Complete Strategy Guide",
        excerpt: "Discover the step-by-step roadmap to securing a top rank in JEE Advanced. From subject-wise breakdown to time management tips.",
        author: "Rahul Verma",
        date: "Feb 8, 2026",
        category: "Exam Strategy",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1000"
    },
    {
        id: 2,
        title: "Top 10 Python Libraries Every Data Scientist Should Know",
        excerpt: "Master these essential Python libraries to boost your data science career. Includes Pandas, NumPy, Scikit-learn, and more.",
        author: "Priya Patel",
        date: "Feb 5, 2026",
        category: "Data Science",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000"
    },
    {
        id: 3,
        title: "The Future of Web Development: Trends to Watch in 2026",
        excerpt: "From AI-driven coding assistants to the rise of WebAssembly, here are the trends shaping the future of the web.",
        author: "Aditya Sharma",
        date: "Jan 28, 2026",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&q=80&w=1000"
    },
    {
        id: 4,
        title: "Why Mentorship Matters in your Coding Journey",
        excerpt: "Learning to code is hard. Here\u2019s why having a mentor can accelerate your learning and help you avoid common pitfalls.",
        author: "Team Henceprove",
        date: "Jan 15, 2026",
        category: "Career Growth",
        image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=1000"
    }
];

const Blogs = () => {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <div className="bg-[#EFF6FF] py-16 border-b border-[#E5E7EB]">
                <div className="container mx-auto px-6 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl lg:text-5xl font-bold text-[#111111] mb-4"
                    >
                        Our Latest Insights
                    </motion.h1>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                        Expert advice, industry trends, and study tips to help you stay ahead.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {blogs.map((blog, index) => (
                        <motion.article
                            key={blog.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl overflow-hidden border border-[#E5E7EB] hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
                        >
                            <div className="h-56 overflow-hidden relative">
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[#2563EB] uppercase tracking-wide border border-gray-100">
                                    {blog.category}
                                </div>
                            </div>

                            <div className="p-8 flex flex-col flex-grow">
                                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {blog.date}</span>
                                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> {blog.author}</span>
                                </div>

                                <h2 className="text-xl font-bold text-[#111111] mb-4 group-hover:text-[#2563EB] transition-colors leading-tight">
                                    <Link to={`/blog/${blog.id}`}>
                                        {blog.title}
                                    </Link>
                                </h2>

                                <p className="text-gray-600 mb-6 text-sm leading-relaxed flex-grow">
                                    {blog.excerpt}
                                </p>

                                <Link to={`/blog/${blog.id}`} className="text-[#2563EB] font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all mt-auto lowercase">
                                    Read Article <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Blogs;
