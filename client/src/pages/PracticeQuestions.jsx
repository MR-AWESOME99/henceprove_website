import React from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const mockQuestions = [
    { id: 1, title: 'Python Programming Quiz - Set 1', questions: 50, difficulty: 'Easy', topic: 'Programming' },
    { id: 2, title: 'Data Structures Practice Set', questions: 75, difficulty: 'Medium', topic: 'Programming' },
    { id: 3, title: 'Machine Learning Test Series', questions: 100, difficulty: 'Hard', topic: 'Data Science' },
    { id: 4, title: 'Web Development MCQs', questions: 60, difficulty: 'Easy', topic: 'Web Development' },
    { id: 5, title: 'React Advanced Questions', questions: 45, difficulty: 'Hard', topic: 'Web Development' },
    { id: 6, title: 'Database SQL Practice', questions: 80, difficulty: 'Medium', topic: 'Programming' }
];

const PracticeQuestions = () => {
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
                        <h1 className="text-4xl font-bold text-gray-900 mb-3">Practice Questions</h1>
                        <p className="text-gray-600">Test your knowledge with our question banks</p>
                    </motion.div>

                    {/* Questions Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {mockQuestions.map((quiz, index) => (
                            <motion.div
                                key={quiz.id}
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
                                    <span className={`text-xs px-2 py-1 rounded ${quiz.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                                            quiz.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-red-100 text-red-700'
                                        }`}>{quiz.difficulty}</span>
                                </div>
                                <span className="text-xs text-gray-500 mb-2 block">{quiz.topic}</span>
                                <h3 className="font-bold text-gray-900 mb-3">{quiz.title}</h3>
                                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                                    <CheckCircle className="w-4 h-4" />
                                    <span>{quiz.questions} Questions</span>
                                </div>
                                <button className="w-full bg-[#2563EB] text-white py-2 rounded-lg font-semibold hover:bg-[#1D4ED8] transition-colors">
                                    Start Practice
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

export default PracticeQuestions;
