import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, Play, FileText, Clock, Award, Users, Star, ArrowLeft, Lock, MessageSquare, Video, BookOpen } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CoursePlayerPanel from '../components/CoursePlayerPanel';

// Mock course data with curriculum
const coursesData = {
    '1': {
        title: 'Complete Python Bootcamp: Go from zero to hero in Python 3',
        description: 'Learn Python like a Professional! Start from the basics and go all the way to creating your own applications and games.',
        image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=1000',
        price: 4999,
        category: 'Programming',
        rating: 4.8,
        students: 1234,
        duration: '40 hours',
        level: 'Beginner',
        instructor: 'Amer Ahmed Shareef',
        overview: 'This comprehensive course covers everything from Python basics to advanced topics including OOP, decorators, generators, and web scraping. You\'ll build real-world projects and gain hands-on experience.',
        curriculum: [
            {
                module: 'Python Basics',
                lessons: [
                    { title: 'Introduction to Python', duration: '15 min', type: 'video', videoUrl: 'https://www.youtube.com/embed/gQNydN6UyI8?autoplay=1' },
                    { title: 'Setting up your environment', duration: '20 min', type: 'video', videoUrl: 'https://www.youtube.com/embed/gQNydN6UyI8?autoplay=1' },
                    { title: 'Variables and Data Types', duration: '30 min', type: 'video', locked: true },
                    { title: 'Practice Quiz', duration: '10 min', type: 'quiz', locked: true }
                ]
            },
            {
                module: 'Control Structures',
                lessons: [
                    { title: 'If-Else Statements', duration: '25 min', type: 'video', locked: true },
                    { title: 'For and While Loops', duration: '30 min', type: 'video', locked: true },
                    { title: 'Break and Continue', duration: '15 min', type: 'video', locked: true },
                    { title: 'Hands-on Exercise', duration: '45 min', type: 'assignment', locked: true }
                ]
            },
            {
                module: 'Functions and Modules',
                lessons: [
                    { title: 'Defining Functions', duration: '20 min', type: 'video', locked: true },
                    { title: 'Lambda Functions', duration: '15 min', type: 'video', locked: true },
                    { title: 'Working with Modules', duration: '25 min', type: 'video', locked: true },
                    { title: 'Module Quiz', duration: '10 min', type: 'quiz', locked: true }
                ]
            },
            {
                module: 'Object-Oriented Programming',
                lessons: [
                    { title: 'Classes and Objects', duration: '30 min', type: 'video', locked: true },
                    { title: 'Inheritance', duration: '25 min', type: 'video', locked: true },
                    { title: 'Polymorphism', duration: '20 min', type: 'video', locked: true },
                    { title: 'Encapsulation', duration: '20 min', type: 'video', locked: true },
                    { title: 'OOP Project', duration: '60 min', type: 'assignment', locked: true }
                ]
            },
            {
                module: 'Advanced Topics',
                lessons: [
                    { title: 'Decorators', duration: '30 min', type: 'video', locked: true },
                    { title: 'Generators', duration: '25 min', type: 'video', locked: true },
                    { title: 'File Handling', duration: '20 min', type: 'video', locked: true },
                    { title: 'Final Project', duration: '120 min', type: 'assignment', locked: true }
                ]
            }
        ]
    },
    '2': {
        title: 'Machine Learning A-Z™: Hands-On Python & R In Data Science',
        description: 'Learn to create Machine Learning Algorithms in Python and R from two Data Science experts.',
        image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=1000',
        price: 5999,
        category: 'Data Science',
        rating: 4.7,
        students: 2145,
        duration: '45 hours',
        level: 'Intermediate',
        instructor: 'Amer Ahmed Shareef',
        overview: 'Master Machine Learning on Python & R. Build powerful models for regression, classification, clustering and more.',
        curriculum: [
            {
                module: 'Data Preprocessing',
                lessons: [
                    { title: 'Importing Libraries', duration: '10 min', type: 'video', videoUrl: 'https://www.youtube.com/embed/gQNydN6UyI8?autoplay=1' },
                    { title: 'Handling Missing Data', duration: '20 min', type: 'video', locked: true },
                    { title: 'Feature Scaling', duration: '15 min', type: 'video', locked: true }
                ]
            },
            {
                module: 'Regression',
                lessons: [
                    { title: 'Simple Linear Regression', duration: '30 min', type: 'video', locked: true },
                    { title: 'Multiple Linear Regression', duration: '35 min', type: 'video', locked: true },
                    { title: 'Polynomial Regression', duration: '25 min', type: 'video', locked: true }
                ]
            },
            {
                module: 'Classification',
                lessons: [
                    { title: 'Logistic Regression', duration: '30 min', type: 'video', locked: true },
                    { title: 'K-NN Algorithm', duration: '25 min', type: 'video', locked: true },
                    { title: 'SVM', duration: '35 min', type: 'video', locked: true },
                    { title: 'Decision Trees', duration: '30 min', type: 'video', locked: true }
                ]
            }
        ]
    },
    '3': {
        title: 'The Web Developer Bootcamp 2025',
        description: 'The only course you need to learn web development - HTML, CSS, JS, Node, and More!',
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1000',
        price: 4499,
        category: 'Web Development',
        rating: 4.9,
        students: 3421,
        duration: '60 hours',
        level: 'Beginner',
        instructor: 'Amer Ahmed Shareef',
        overview: 'Become a full-stack web developer with just ONE course. HTML, CSS, Javascript, Node, React, MongoDB and more!',
        curriculum: [
            {
                module: 'HTML Fundamentals',
                lessons: [
                    { title: 'HTML Introduction', duration: '15 min', type: 'video', videoUrl: 'https://www.youtube.com/embed/gQNydN6UyI8?autoplay=1' },
                    { title: 'Text Elements', duration: '20 min', type: 'video', locked: true },
                    { title: 'Links and Images', duration: '25 min', type: 'video', locked: true },
                    { title: 'Forms', duration: '30 min', type: 'video', locked: true }
                ]
            },
            {
                module: 'CSS Mastery',
                lessons: [
                    { title: 'CSS Basics', duration: '20 min', type: 'video', locked: true },
                    { title: 'Flexbox', duration: '30 min', type: 'video', locked: true },
                    { title: 'Grid Layout', duration: '35 min', type: 'video', locked: true },
                    { title: 'Responsive Design', duration: '40 min', type: 'video', locked: true }
                ]
            },
            {
                module: 'JavaScript Essentials',
                lessons: [
                    { title: 'JS Basics', duration: '25 min', type: 'video', locked: true },
                    { title: 'DOM Manipulation', duration: '35 min', type: 'video', locked: true },
                    { title: 'Events', duration: '30 min', type: 'video', locked: true },
                    { title: 'Async JavaScript', duration: '40 min', type: 'video', locked: true }
                ]
            },
            {
                module: 'React Framework',
                lessons: [
                    { title: 'React Basics', duration: '30 min', type: 'video', locked: true },
                    { title: 'Components & Props', duration: '35 min', type: 'video', locked: true },
                    { title: 'State & Hooks', duration: '40 min', type: 'video', locked: true },
                    { title: 'React Router', duration: '30 min', type: 'video', locked: true }
                ]
            }
        ]
    }
};

const CourseOverviewCard = ({ course }) => {
    const stats = {
        avgScore: 85,
        successRate: 92,
        videos: 24,
        learningUnits: 12,
        totalHours: course.duration,
        certificates: 154
    };

    return (
        <div className="bg-[#111111] text-white rounded-xl shadow-2xl border border-gray-800 p-5 overflow-hidden relative mb-6">
            <h3 className="text-lg font-bold text-white leading-tight mb-4">Course Insights</h3>

            {/* Circular Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                    <div className="relative w-16 h-16 mx-auto mb-2 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="32" cy="32" r="28" stroke="#333" strokeWidth="4" fill="none" />
                            <circle
                                cx="32" cy="32" r="28"
                                stroke="#10B981"
                                strokeWidth="4"
                                fill="none"
                                strokeDasharray="175.9"
                                strokeDashoffset={175.9 * (1 - stats.avgScore / 100)}
                                strokeLinecap="round"
                            />
                        </svg>
                        <span className="absolute text-sm font-bold">{stats.avgScore}%</span>
                    </div>
                    <p className="text-xs text-gray-400 font-medium">Avg score</p>
                </div>

                <div className="text-center">
                    <div className="relative w-16 h-16 mx-auto mb-2 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="32" cy="32" r="28" stroke="#333" strokeWidth="4" fill="none" />
                            <circle
                                cx="32" cy="32" r="28"
                                stroke="#2563EB"
                                strokeWidth="4"
                                fill="none"
                                strokeDasharray="175.9"
                                strokeDashoffset={175.9 * (1 - stats.successRate / 100)}
                                strokeLinecap="round"
                            />
                        </svg>
                        <span className="absolute text-sm font-bold">{stats.successRate}%</span>
                    </div>
                    <p className="text-xs text-gray-400 font-medium">Success rate</p>
                </div>
            </div>

            {/* Grid Stats */}
            <div className="grid grid-cols-3 gap-y-6 gap-x-2 text-center text-xs">
                <div>
                    <Users className="w-5 h-5 text-gray-400 mx-auto mb-1.5" />
                    <span className="block text-white font-bold text-sm mb-0.5">{course.students?.toLocaleString() || '1.2k'}</span>
                    <span className="text-gray-500">Students</span>
                </div>
                <div>
                    <Video className="w-5 h-5 text-gray-400 mx-auto mb-1.5" />
                    <span className="block text-white font-bold text-sm mb-0.5">{stats.videos}</span>
                    <span className="text-gray-500">Videos</span>
                </div>
                <div>
                    <BookOpen className="w-5 h-5 text-gray-400 mx-auto mb-1.5" />
                    <span className="block text-white font-bold text-sm mb-0.5">{stats.learningUnits}</span>
                    <span className="text-gray-500">Units</span>
                </div>
                <div>
                    <Clock className="w-5 h-5 text-gray-400 mx-auto mb-1.5" />
                    <span className="block text-white font-bold text-sm mb-0.5">{stats.totalHours}</span>
                    <span className="text-gray-500">Duration</span>
                </div>
                <div>
                    <MessageSquare className="w-5 h-5 text-gray-400 mx-auto mb-1.5" />
                    <span className="block text-white font-bold text-sm mb-0.5">54</span>
                    <span className="text-gray-500">Social</span>
                </div>
                <div>
                    <Award className="w-5 h-5 text-gray-400 mx-auto mb-1.5" />
                    <span className="block text-white font-bold text-sm mb-0.5">{stats.certificates}</span>
                    <span className="text-gray-500">Certificates</span>
                </div>
            </div>

            {/* Bottom Chart Graphic Mockup */}
            <div className="mt-6 pt-4 border-t border-gray-800">
                <div className="flex items-end justify-between h-12 gap-1 px-2">
                    {[40, 70, 45, 90, 60, 80, 50].map((h, i) => (
                        <div
                            key={i}
                            className="w-full bg-gray-800 rounded-t-sm hover:bg-[#2563EB] transition-colors duration-300"
                            style={{ height: `${h}%` }}
                        />
                    ))}
                </div>
                <p className="text-[10px] text-gray-500 text-center mt-2">Student engagement over time</p>
            </div>
        </div>
    );
};

const CourseDetail = () => {
    const { id } = useParams();
    const course = coursesData[id];
    const [expandedModules, setExpandedModules] = useState([0]);
    const [activeLesson, setActiveLesson] = useState(null);
    const [isPlayerOpen, setIsPlayerOpen] = useState(false);

    if (!course) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h2>
                    <Link to="/courses" className="text-[#2563EB] hover:underline">
                        Browse all courses
                    </Link>
                </div>
            </div>
        );
    }

    const allLessons = course.curriculum.flatMap(m => m.lessons);

    const toggleModule = (index) => {
        setExpandedModules(prev =>
            prev.includes(index)
                ? prev.filter(i => i !== index)
                : [...prev, index]
        );
    };

    const openLesson = (lesson) => {
        setActiveLesson(lesson);
        setIsPlayerOpen(true);
    };

    const handleNext = () => {
        const currentIndex = allLessons.findIndex(l => l.title === activeLesson?.title);
        if (currentIndex < allLessons.length - 1) {
            setActiveLesson(allLessons[currentIndex + 1]);
        }
    };

    const handlePrev = () => {
        const currentIndex = allLessons.findIndex(l => l.title === activeLesson?.title);
        if (currentIndex > 0) {
            setActiveLesson(allLessons[currentIndex - 1]);
        }
    };

    const totalLessons = course.curriculum.reduce((acc, module) => acc + module.lessons.length, 0);

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-[#1D4ED8] to-[#2563EB] text-white py-12 md:py-16">
                <div className="container mx-auto px-6">
                    <Link to="/courses" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to Courses
                    </Link>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="md:col-span-2">
                            <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                                {course.category}
                            </span>
                            <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">{course.title}</h1>
                            <p className="text-lg text-white/90 mb-6">{course.description}</p>

                            <div className="flex flex-wrap items-center gap-4 text-sm">
                                <div className="flex items-center gap-1">
                                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                                    <span className="font-bold">{course.rating}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Users className="w-4 h-4" />
                                    <span>{course.students.toLocaleString()} students</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    <span>{course.duration}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Award className="w-4 h-4" />
                                    <span>{course.level}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="bg-white text-gray-900 p-6 rounded-xl shadow-lg w-full">
                                <p className="text-3xl font-bold text-[#2563EB] mb-2">₹{course.price.toLocaleString()}</p>
                                <button className="w-full bg-[#2563EB] text-white py-3 rounded-lg font-semibold hover:bg-[#1D4ED8] transition-colors mb-3">
                                    Enroll Now
                                </button>
                                <p className="text-xs text-gray-500 text-center">30-day money-back guarantee</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Course Content */}
            <section className="py-12 md:py-16">
                <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
                    {/* Sidebar (Now on Left) */}
                    <div className="md:col-span-1 border-r border-gray-100 pr-8">
                        {/* Course Overview Highlights (Reused from previous sidebar) */}
                        <CourseOverviewCard course={course} />

                        {/* Instructor Info */}
                        <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 mt-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Instructor</h3>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-[#2563EB] rounded-full flex items-center justify-center text-white font-bold">
                                    {course.instructor.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">{course.instructor}</p>
                                    <p className="text-sm text-gray-500">Expert Educator</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Content (Now on Right) */}
                    <div className="md:col-span-2">
                        {/* Overview */}
                        <div className="mb-10">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Overview</h2>
                            <p className="text-gray-600 leading-relaxed text-lg">{course.overview}</p>
                        </div>

                        {/* Curriculum Accordion */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Curriculum</h2>
                            <p className="text-gray-600 mb-6">{course.curriculum.length} modules • {totalLessons} lessons • {course.duration} total</p>

                            <div className="space-y-3">
                                {course.curriculum.map((module, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="border border-gray-200 rounded-lg overflow-hidden"
                                    >
                                        {/* Module Header */}
                                        <button
                                            onClick={() => toggleModule(index)}
                                            className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                                        >
                                            <div className="flex items-center gap-3">
                                                <motion.div
                                                    animate={{ rotate: expandedModules.includes(index) ? 180 : 0 }}
                                                    transition={{ duration: 0.2 }}
                                                >
                                                    <ChevronDown className="w-5 h-5 text-gray-600" />
                                                </motion.div>
                                                <div className="text-left">
                                                    <h3 className="font-bold text-gray-900">{module.module}</h3>
                                                    <p className="text-sm text-gray-500">{module.lessons.length} lessons</p>
                                                </div>
                                            </div>
                                            <span className="text-sm text-gray-500">
                                                {module.lessons.reduce((acc, lesson) => acc + parseInt(lesson.duration), 0)} min
                                            </span>
                                        </button>

                                        {/* Module Content */}
                                        <motion.div
                                            initial={false}
                                            animate={{
                                                height: expandedModules.includes(index) ? 'auto' : 0,
                                                opacity: expandedModules.includes(index) ? 1 : 0
                                            }}
                                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                            className="overflow-hidden"
                                        >
                                            <div className="p-4 bg-white space-y-2">
                                                {module.lessons.map((lesson, lessonIndex) => (
                                                    <div
                                                        key={lessonIndex}
                                                        onClick={() => {
                                                            if (!lesson.locked) {
                                                                openLesson(lesson);
                                                            }
                                                        }}
                                                        className={`flex items-center justify-between py-2 px-3 rounded transition-all duration-200 ${!lesson.locked
                                                            ? activeLesson?.title === lesson.title
                                                                ? 'bg-[#EFF6FF] border-l-4 border-[#2563EB] cursor-pointer'
                                                                : 'hover:bg-gray-50 cursor-pointer'
                                                            : 'cursor-not-allowed opacity-60'
                                                            }`}
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            {lesson.locked ? (
                                                                <Lock className="w-4 h-4 text-gray-400" />
                                                            ) : (
                                                                <>
                                                                    {lesson.type === 'video' && (
                                                                        <Play className={`w-4 h-4 ${activeLesson?.title === lesson.title ? 'text-[#2563EB]' : 'text-gray-400'}`} />
                                                                    )}
                                                                    {lesson.type === 'quiz' && <FileText className="w-4 h-4 text-green-600" />}
                                                                    {lesson.type === 'assignment' && <FileText className="w-4 h-4 text-orange-600" />}
                                                                </>
                                                            )}
                                                            <span className={`text-sm ${activeLesson?.title === lesson.title ? 'text-[#2563EB] font-bold' : 'text-gray-700'}`}>
                                                                {lesson.title}
                                                            </span>
                                                        </div>
                                                        <span className="text-xs text-gray-500">{lesson.duration}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* Course Player Panel */}
            <CoursePlayerPanel
                isOpen={isPlayerOpen}
                onClose={() => setIsPlayerOpen(false)}
                lesson={activeLesson}
                onNext={handleNext}
                onPrev={handlePrev}
            />

            <Footer />
        </div>
    );
};

export default CourseDetail;
