import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import axios from 'axios';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        try {
            await axios.post('http://localhost:5000/api/contact', formData);
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            setStatus('error');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="container mx-auto py-20 px-6">
                <div className="grid md:grid-cols-2 gap-16">
                    <div>
                        <span className="text-[#2563EB] font-bold tracking-wider uppercase text-sm mb-4 block">Get in Touch</span>
                        <h1 className="text-4xl font-bold text-[#111111] mb-6">Let's Start a Conversation</h1>
                        <p className="text-gray-600 text-lg mb-12 leading-relaxed">
                            Have questions about our courses, bootcamps, or enterprise solutions? We're here to help you.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6">
                                <div className="p-4 rounded-xl bg-white border border-[#E5E7EB] text-[#2563EB] shadow-sm">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#111111] text-lg mb-1">Email Us</h4>
                                    <p className="text-gray-600">support@henceprove.com</p>
                                    <p className="text-gray-600">careers@henceprove.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="p-4 rounded-xl bg-white border border-[#E5E7EB] text-[#2563EB] shadow-sm">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#111111] text-lg mb-1">Call Us</h4>
                                    <a href="tel:09059294874" className="text-gray-600 hover:text-[#2563EB] transition-colors">090592 94874</a>
                                    <p className="text-gray-500 text-sm">(Mon-Fri, 9am - 6pm IST)</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="p-4 rounded-xl bg-white border border-[#E5E7EB] text-[#2563EB] shadow-sm">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#111111] text-lg mb-1">Visit Us</h4>
                                    <p className="text-gray-600 leading-relaxed">
                                        CCHV+G26 SU Knowledge Hub Foundation,<br />
                                        Rd Number 3, Venkateshwara Nagar,<br />
                                        Sri Nagar Colony, Aurora Colony,<br />
                                        Banjara Hills, Hyderabad,<br />
                                        Telangana 500073
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white border border-[#E5E7EB] p-8 md:p-12 rounded-2xl shadow-sm">
                        <h3 className="text-2xl font-bold text-[#111111] mb-8">Send us a message</h3>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold mb-2 text-gray-700">Your Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg px-5 py-3 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-colors resize-none"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-2 text-gray-700">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg px-5 py-3 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-colors resize-none"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-2 text-gray-700">Message</label>
                                <textarea
                                    required
                                    rows="4"
                                    className="w-full bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg px-5 py-3 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-colors resize-none"
                                    placeholder="How can we help you?"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="w-full py-4 bg-[#2563EB] text-white rounded-lg font-bold text-lg hover:bg-[#1D4ED8] transition-all flex items-center justify-center gap-2 shadow-sm shadow-blue-500/30"
                            >
                                {status === 'sending' ? 'Sending...' : <>Send Message <Send className="w-5 h-5" /></>}
                            </button>

                            {status === 'success' && (
                                <p className="text-green-600 text-center font-bold">Message sent successfully!</p>
                            )}
                            {status === 'error' && (
                                <p className="text-red-500 text-center font-bold">Something went wrong. Please try again.</p>
                            )}
                        </form>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Contact;
