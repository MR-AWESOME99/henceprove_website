import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PageTransition from './PageTransition';
import Home from '../pages/Home';
import CourseDetail from '../pages/CourseDetail';
import Contact from '../pages/Contact';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Courses from '../pages/Courses';
import Blogs from '../pages/Blogs';
import Account from '../pages/Account';
import ExamSimulator from '../pages/ExamSimulator';
import PDFNotes from '../pages/PDFNotes';
import VideoLectures from '../pages/VideoLectures';
import PracticeQuestions from '../pages/PracticeQuestions';

const AnimatedRoutes = () => {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<PageTransition><Home /></PageTransition>} />
                <Route path="/courses" element={<PageTransition><Courses /></PageTransition>} />
                <Route path="/course/:id" element={<PageTransition><CourseDetail /></PageTransition>} />
                <Route path="/blogs" element={<PageTransition><Blogs /></PageTransition>} />
                <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
                <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
                <Route path="/register" element={<PageTransition><Register /></PageTransition>} />
                <Route path="/account" element={<PageTransition><Account /></PageTransition>} />
                <Route path="/exam-simulator" element={<PageTransition><ExamSimulator /></PageTransition>} />
                <Route path="/pdf-notes" element={<PageTransition><PDFNotes /></PageTransition>} />
                <Route path="/video-lectures" element={<PageTransition><VideoLectures /></PageTransition>} />
                <Route path="/practice-questions" element={<PageTransition><PracticeQuestions /></PageTransition>} />
                {/* Fallback for blog detail to just show blogs for now since we don't have a detail page yet */}
                <Route path="/blog/:id" element={<PageTransition><Blogs /></PageTransition>} />
            </Routes>
        </AnimatePresence>
    );
};

export default AnimatedRoutes;
