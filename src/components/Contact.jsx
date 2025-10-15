import React from 'react';
import { IoLocationSharp } from "react-icons/io5";
import { MdEmail } from 'react-icons/md';
import { PiPhone } from 'react-icons/pi';
import { ImInstagram } from 'react-icons/im';
import { LiaLinkedin } from 'react-icons/lia';

const Contact = () => {
    return (
        <section
            id="contact"
            className="py-20 px-6 bg-gradient-to-r from-[#01191d] to-[#022c2b]">
            <div className="container mx-auto">
                <h2 className="text-3xl font-bold text-center mb-2 text-gray-300">
                    Get In<span className="text-outline"> Touch</span>
                </h2>
                <p className="text-gray-500 text-center mb-12">
                    Have a project in mind? I’d love to hear from you.
                </p>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12 border border-white/20">
                    <div>
                        <h3 className="text-xl font-semibold mb-6 text-white">Contact Details</h3>
                        <div className="space-y-6">
                            {/* LOCATION */}
                            <div
                                className="flex items-start cursor-pointer"
                                onClick={() => {
                                    window.open("https://maps.app.goo.gl/ix1QHtTTuTowFiGb7", "_blank");
                                }}
                            >
                                <div className="p-3 bg-white/10 backdrop-blur-3xl rounded-full mr-4 border border-white/20">
                                    <IoLocationSharp className="text-white text-xl" />
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold">Location</h4>
                                    <p className="text-slate-300 hover:text-teal-400">Thanjavur, Tamil Nadu</p>
                                </div>
                            </div>

                            {/* EMAIL */}
                            <div
                                className="flex items-start cursor-pointer"
                                onClick={() => {
                                    navigator.clipboard.writeText("tamilvananvm@gmail.com");
                                    // Open Gmail compose page in a new tab
                                    window.open(
                                        "https://mail.google.com/mail/?view=cm&to=tamilvananvm@gmail.com",
                                        "_blank"
                                    );
                                }}
                            >
                                <div className="p-3 bg-white/10 backdrop-blur-3xl rounded-full mr-4 border border-white/20">
                                    <MdEmail className="text-white text-xl" />
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold">Email</h4>
                                    <p className="text-slate-300 hover:text-teal-400">
                                        tamilvananvm@gmail.com
                                    </p>
                                </div>
                            </div>

                            {/* PHONE */}
                            <div
                                className="flex items-start cursor-pointer"
                                onClick={() => {
                                    navigator.clipboard.writeText("6374923727");
                                    window.location.href = "tel:6374923727";
                                    alert("📞 Phone number copied to clipboard!");
                                }}
                            >
                                <div className="p-3 bg-white/10 backdrop-blur-3xl rounded-full mr-4 border border-white/20">
                                    <PiPhone className="text-white text-xl" />
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold">Phone</h4>
                                    <p className="text-slate-300 hover:text-teal-400">6374923727</p>
                                </div>
                            </div>
                        </div>

                        <div className='mt-8'>
                            <h4 className='font-semibold mb-4 text-white'>Follow Me</h4>
                            <div className='flex gap-4'>
                                <a href="https://www.instagram.com/tamil_04_rage/?__pwa=1" target="_blank" rel="noopener noreferrer">
                                    <div className='p-3 bg-white/10 backdrop-blur-2xl rounded-full hover:bg-teal-500 text-white border border-white/20'>
                                        <ImInstagram />
                                    </div>
                                </a>
                                <a href="https://www.linkedin.com/in/tamilvanan-v-m-360a98278/" target="_blank" rel="noopener noreferrer">
                                    <div className='p-3 bg-white/10 backdrop-blur-2xl rounded-full hover:bg-teal-500 text-white border border-white/20'>
                                        <LiaLinkedin />
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* GMAIL MESSAGE FORM */}
                    <div>
                        <h3 className='text-xl font-semibold mb-6 text-white'>Send me a message</h3>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                const name = e.target.name.value;
                                const email = e.target.email.value;
                                const subject = e.target.subject.value;
                                const message = e.target.message.value;

                                const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=tamilvananvm@gmail.com&su=${encodeURIComponent(
                                    subject
                                )}&body=${encodeURIComponent(
                                    `Hi Tamilvanan,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`
                                )}`;

                                window.open(gmailLink, "_blank");
                            }}
                            className='space-y-4'
                        >
                            <div>
                                <label className='block mb-2 text-sm text-slate-300'>Your Name</label>
                                <input
                                    type='text'
                                    name='name'
                                    required
                                    className='w-full px-4 py-2 bg-white/10 rounded-lg border border-white/10 focus:ring-3 focus:ring-teal-400'
                                />
                            </div>

                            <div>
                                <label className='block mb-2 text-sm text-slate-300'>Email</label>
                                <input
                                    type='email'
                                    name='email'
                                    required
                                    className='w-full px-4 py-2 bg-white/10 rounded-lg border border-white/10 focus:ring-3 focus:ring-teal-400'
                                />
                            </div>

                            <div>
                                <label className='block mb-2 text-sm text-slate-300'>Subject</label>
                                <input
                                    type='text'
                                    name='subject'
                                    required
                                    className='w-full px-4 py-2 bg-white/10 rounded-lg border border-white/10 focus:ring-3 focus:ring-teal-400'
                                />
                            </div>

                            <div>
                                <label className='block mb-2 text-sm text-slate-300'>Message</label>
                                <textarea
                                    name='message'
                                    required
                                    className='w-full px-4 py-2 bg-white/10 rounded-lg border border-white/10 focus:ring-3 focus:ring-teal-400'
                                ></textarea>
                            </div>

                            <button
                                type='submit'
                                className='px-6 py-2 rounded-full bg-gradient-to-r from-teal-400 to-teal-700 text-white hover:opacity-70 transition-opacity'
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
