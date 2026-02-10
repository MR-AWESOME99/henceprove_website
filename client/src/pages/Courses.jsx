import React, { useState } from 'react';
import { Search, Filter, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import CourseCard from '../components/CourseCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const coursesData = [
    {
        _id: '1',
        title: 'Complete Python Bootcamp: Go from zero to hero in Python 3',
        description: 'Learn Python like a Professional! Start from the basics and go all the way to creating your own applications and games.',
        image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=1000',
        price: 4999,
        category: 'Programming',
        rating: 4.8,
        numReviews: 124,
        instructor: 'Amer Ahmed Shareef'
    },
    {
        _id: '2',
        title: 'Machine Learning A-Z™: Hands-On Python & R In Data Science',
        description: 'Learn to create Machine Learning Algorithms in Python and R from two Data Science experts. Code templates included.',
        image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=1000',
        price: 5999,
        category: 'Data Science',
        rating: 4.7,
        numReviews: 89,
        instructor: 'Amer Ahmed Shareef'
    },
    {
        _id: '3',
        title: 'The Web Developer Bootcamp 2025',
        description: 'The only course you need to learn web development - HTML, CSS, JS, Node, and More!',
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1000',
        price: 4499,
        category: 'Web Development',
        rating: 4.9,
        numReviews: 215,
        instructor: 'Amer Ahmed Shareef'
    },
    {
        _id: '4',
        title: 'Java Programming Masterclass covering Java 11 & Java 17',
        description: 'Learn Java In This Course And Become a Computer Programmer. Obtain valuable Core Java Skills And Java Certification',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000',
        price: 3999,
        category: 'Programming',
        rating: 4.6,
        numReviews: 450,
        instructor: 'Amer Ahmed Shareef'
    },
    {
        _id: '5',
        title: 'React - The Complete Guide (incl Hooks, React Router, Redux)',
        description: 'Dive in and learn React.js from scratch! Learn Reactjs, Hooks, Redux, React Routing, Animations, Next.js and way more!',
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1000',
        price: 5499,
        category: 'Web Development',
        rating: 4.8,
        numReviews: 310,
        instructor: 'Amer Ahmed Shareef'
    },
    {
        _id: '6',
        title: 'Data Structures and Algorithms: Deep Dive Using Java',
        description: 'Learn about Arrays, Linked Lists, Trees, Hashtables, Stacks, Queues, Heaps, Sort algorithms and Search algorithms',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000',
        price: 2999,
        category: 'Computer Science',
        rating: 4.5,
        numReviews: 180,
        instructor: 'Amer Ahmed Shareef'
    }
];

const Courses = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', 'Programming', 'Web Development', 'Data Science', 'Computer Science'];

    const filteredCourses = coursesData.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* Header Section */}
            <div className="bg-[#EFF6FF] py-16 md:py-24 border-b border-[#E5E7EB]">
                <div className="container mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-bold text-[#111111] mb-6">
                            Explore Our Courses
                        </h1>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-10">
                            Master new skills with our structured learning paths designed by industry experts.
                        </p>

                        {/* Search Bar */}
                        <div className="max-w-2xl mx-auto relative mb-10">
                            <input
                                type="text"
                                placeholder="Search for courses..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-300 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 outline-none shadow-sm transition-all"
                            />
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Content Section */}
            <div className="container mx-auto px-6 py-16">
                <div className="flex flex-col md:flex-row gap-8">

                    {/* Filters - Sidebar on Desktop */}
                    <div className="w-full md:w-64 flex-shrink-0">
                        <div className="sticky top-24">
                            <div className="flex items-center gap-2 font-bold text-[#111111] mb-4 text-lg">
                                <Filter className="w-5 h-5 text-[#2563EB]" /> Filters
                            </div>
                            <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 shadow-sm">
                                <h4 className="font-semibold text-gray-700 mb-4 text-sm uppercase tracking-wider">Categories</h4>
                                <div className="space-y-2">
                                    {categories.map(cat => (
                                        <button
                                            key={cat}
                                            onClick={() => setActiveCategory(cat)}
                                            className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${activeCategory === cat ? 'bg-[#EFF6FF] text-[#2563EB] font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Course Grid */}
                    <div className="flex-grow">
                        <div className="flex items-center justify-between mb-6">
                            <p className="text-gray-500 text-sm">
                                Showing <span className="font-bold text-[#111111]">{filteredCourses.length}</span> results
                            </p>
                        </div>

                        {filteredCourses.length > 0 ? (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredCourses.map(course => (
                                    <CourseCard key={course._id} course={course} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                                <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-gray-900 mb-2">No Courses Found</h3>
                                <p className="text-gray-500">Try adjusting your search or filters to find what you're looking for.</p>
                                <button
                                    onClick={() => { setSearchTerm(''); setActiveCategory('All'); }}
                                    className="mt-6 text-[#2563EB] font-semibold hover:underline"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Courses;
