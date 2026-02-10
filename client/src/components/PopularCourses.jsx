import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CourseCard from './CourseCard'; // Reusing the minimal white card

const PopularCourses = ({ courses }) => {
    return (
        <section className="py-24 bg-[#FAFAFA] border-t border-[#E5E7EB]">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h2 className="text-3xl lg:text-4xl font-bold text-[#111111] mb-4">
                            Popular Courses and Boot Camps
                        </h2>
                        <p className="text-gray-600 max-w-2xl">
                            Explore our highest-rated programs designed for career transformation.
                        </p>
                    </div>
                    <Link to="/courses" className="text-[#2563EB] font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                        View All Programs <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.slice(0, 3).map((course) => (
                        <CourseCard key={course._id} course={course} variant="popular" />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PopularCourses;
