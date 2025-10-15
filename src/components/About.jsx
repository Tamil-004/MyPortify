import React from 'react';

const About = () => {
    return (
        <section id="about" className="py-20 px-6 bg-gradient-to-r from-[#01191d] to-[#0F3325]">
            <div className='container mx-auto'>
                <h2 className='text-3xl font-bold text-center mb-2 text-gray-300'>About<span className='text-outline'> Me</span></h2>
                <p className='text-gray-500 text-center mb-12'>Get to know more about my background and Experience.     </p>
                <div className="bg-[#022c2b] backdrop-blur-md rounded-2xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12 border border-white/20">
                    <div>
                        <h3 className="text-xl font-semibold mb-4 text-white">Who am I ?   </h3>
                        <p className='text-slate-300 mb-4'>
                            I'm Tamilvanan, a passionate Java and Android developer dedicated to creating engaging and user-focused applications. With a strong foundation in Java, XML, and Android Studio, I specialize in building clean, efficient, and interactive mobile experiences that combine performance with design.
                            I’ve developed projects like a Tic Tac Toe game with offline, multiplayer, and bot modes powered by the Minimax algorithm, and an AI-powered voice assistant featuring real-time chat and 3D avatar interaction. These experiences have strengthened my skills in problem-solving, logical thinking, and UI/UX integration.
                        </p>
                        <p className='text-slate-300'>
                            I take pride in writing structured, maintainable code and bringing ideas to life through intuitive design and smooth functionality. As a fresher, I’m eager to grow, learn continuously, and contribute to impactful digital products that make technology feel more human.
                        </p>
                        <div className="mt-8 grid grid-cols-2 gap-4 text-gray-300">
                            <div>
                                <p>Name:</p>
                                <p className="font-medium text-white">Tamilvanan V M</p>
                            </div>
                            <div>
                                <p>Graduation:</p>
                                <p className="font-medium text-white">B.E. Computer Science Engineering</p>
                            </div>
                            <div>
                                <p>Email:</p>
                                <p className="font-medium text-white">tamilvananvm@gmail.com</p>
                            </div>
                            <div>
                                <p>Phone No:</p>
                                <p className="font-medium text-white">6374923727</p>
                            </div>
                        </div>

                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-4 text-white">My Experience</h3>
                        <div className="space-y-6">
                            <div className='bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10' >
                                <div className='flex justify-between items-start'>
                                    <div>
                                        <h4 className="font-semibold text-white">Java Developer Intern</h4>
                                        <p className="text-teal-400 text-sm">Skypark Itech Solutions</p>
                                    </div>
                                    <span className="px-3 py-1 bg-teal-400/10 text-teal-400 rounded-full text-[10px] sm:text-sm">2024</span>

                                </div>

                            </div>

                            <div className='bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10' >
                                <div className='flex justify-between items-start'>
                                    <div>
                                        <h4 className="font-semibold text-white"></h4>
                                        <p className="text-teal-400 text-sm"></p>
                                    </div>
                                    <span className="px-3 py-1 bg-teal-400/10 text-teal-400 rounded-full text-[10px] sm:text-sm"></span>

                                </div>

                            </div>
                            <div className='bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10' >
                                <div className='flex justify-between items-start'>
                                    <div>
                                        <h4 className="font-semibold text-white"></h4>
                                        <p className="text-teal-400 text-sm"></p>
                                    </div>
                                    <span className="px-3 py-1 bg-teal-400/10 text-teal-400 rounded-full text-[10px] sm:text-sm"></span>

                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default About