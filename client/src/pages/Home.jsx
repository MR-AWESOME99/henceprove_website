import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import WhyChooseHence from '../components/WhyChooseHence';
import PopularCourses from '../components/PopularCourses';
import IntensiveBootcamps from '../components/IntensiveBootcamps';
import ExamPreparation from '../components/ExamPreparation';
import FreeExamSimulator from '../components/FreeExamSimulator';
import StudyMaterial from '../components/StudyMaterial';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';
import axios from 'axios';

const Home = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/courses');
                setCourses(data);
            } catch (error) {
                console.error("Error fetching courses", error);
                // Fallback data
                setCourses([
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
                    }
                ]);
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);

    const SectionWrapper = ({ children, delay = 0 }) => (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <main>
                <Hero />

                <SectionWrapper>
                    <WhyChooseHence />
                </SectionWrapper>

                <SectionWrapper delay={0.1}>
                    <PopularCourses courses={courses} />
                </SectionWrapper>

                <SectionWrapper delay={0.1}>
                    <IntensiveBootcamps />
                </SectionWrapper>

                <SectionWrapper delay={0.1}>
                    <ExamPreparation />
                </SectionWrapper>

                <SectionWrapper delay={0.1}>
                    <FreeExamSimulator />
                </SectionWrapper>

                <SectionWrapper delay={0.1}>
                    <StudyMaterial />
                </SectionWrapper>

                <SectionWrapper delay={0.1}>
                    <Testimonials />
                </SectionWrapper>
            </main>

            <Footer />
        </div>
    );
};

export default Home;
