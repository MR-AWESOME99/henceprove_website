import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-[#E5E7EB] pt-20 pb-10">
            <div className="container mx-auto">
                <div className="grid md:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="text-2xl font-bold tracking-tight text-[#111111] mb-6 block">
                            Hence<span className="text-[#2563EB]">prove</span>
                        </Link>
                        <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                            The most realistic hands-on learning platform trusted by top performers across India. Master skills that matter.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-8 h-8 rounded-full bg-[#EFF6FF] flex items-center justify-center hover:bg-[#2563EB] hover:text-white transition-colors text-[#2563EB]">
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-[#111111] mb-6">Quick Links</h4>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li><Link to="/courses" className="hover:text-[#2563EB] transition-colors">All Courses</Link></li>
                            <li><Link to="/courses" className="hover:text-[#2563EB] transition-colors">Bootcamps</Link></li>
                            <li><Link to="/exam-simulator" className="hover:text-[#2563EB] transition-colors">Exam Preparation</Link></li>
                            <li><Link to="/" className="hover:text-[#2563EB] transition-colors">About Us</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-[#111111] mb-6">Popular Skills</h4>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li><Link to="/course/python" className="hover:text-[#2563EB] transition-colors">Python Programming</Link></li>
                            <li><Link to="/course/ml" className="hover:text-[#2563EB] transition-colors">Machine Learning</Link></li>
                            <li><Link to="/course/web-dev" className="hover:text-[#2563EB] transition-colors">Full Stack Web Dev</Link></li>
                            <li><Link to="/course/data-science" className="hover:text-[#2563EB] transition-colors">Data Science</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-[#111111] mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-[#2563EB]" /> support@henceprove.com
                            </li>
                            <li className="leading-relaxed">
                                CCHV+G26 SU Knowledge Hub Foundation,<br />
                                Rd Number 3, Venkateshwara Nagar,<br />
                                Sri Nagar Colony, Aurora Colony,<br />
                                Banjara Hills, Hyderabad,<br />
                                Telangana 500073
                            </li>
                            <li>
                                <a href="tel:09059294874" className="hover:text-[#2563EB] transition-colors">090592 94874</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-[#E5E7EB] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                    <div>
                        &copy; 2025 Henceprove Education Pvt. Ltd. All rights reserved.
                    </div>
                    <div className="flex gap-6">
                        <Link to="/privacy" className="hover:text-[#111111] transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-[#111111] transition-colors">Terms of Service</Link>
                        <Link to="/refund" className="hover:text-[#111111] transition-colors">Refund Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
