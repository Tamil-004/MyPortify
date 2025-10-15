import React, { Fragment } from "react";

import { FaInstagram, FaWhatsapp, FaGithub, FaLinkedin } from "react-icons/fa";

const Hero = () => {
    return (
        <Fragment>
            <section id='home' className="relative min-h-screen flex items-center justify-center pt-16 pb-20">

                
                <div className="absolute inset-0 bg-[url('./assets/Leo1.png')] bg-center bg-cover bg-no-repeat "></div>
                <div className="absolute insert-0"></div>
                { }
                <div className="relative z-10 container mx-auto px-6 flex flex-col md:flex-row items-center">
                    <div className="flex-1 text-center md:text-left">
                        <h3 className="text-lg font-light capitalize tracking-wide text-teal-500">
                            I'm Tamilvanan</h3>
                       
                        <p className="mt-4 text-gray-300 max-w-xl">
                            A developer who blends technology with design to craft meaningful digital experiences. From Android apps to AI-driven interfaces, I turn ideas into interactive, user-centered solutions.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium text-gray-400">
                            <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full">Web Design</span>
                            <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full">UI/UX Design</span>
                            <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full">React</span>
                            <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full">JavaScript</span>
                        </div>

                        <div className="flex text-gray-400 gap-5 mt-8 justify-center md:justify-start">
                            <a href="https://www.instagram.com/tamil_04_rage/?__pwa=1" target="_blank" rel="noopener noreferrer">
                                <button className="p-3 bg-white/10 rounded-full hover:bg-teal-400 transition-colors">
                                    <FaInstagram />
                                </button>
                            </a>

                            <a href="https://wa.me/6374923727" target="_blank" rel="noopener noreferrer">
                                <button className="p-3 bg-white/10 rounded-full hover:bg-teal-400 transition-colors">
                                    <FaWhatsapp />
                                </button>
                            </a>

                            <a href="https://www.linkedin.com/in/tamilvanan-v-m-360a98278/" target="_blank" rel="noopener noreferrer">
                                <button className="p-3 bg-white/10 rounded-full hover:bg-teal-400 transition-colors">
                                    <FaLinkedin />
                                </button>
                            </a>

                            <a href="https://github.com/Tamil-004" target="_blank" rel="noopener noreferrer">
                                <button className="p-3 bg-white/10 rounded-full hover:bg-teal-400 transition-colors">
                                    <FaGithub />
                                </button>
                            </a>
                        </div>

                        <div className="mt-8 flex flex-col sm:flex-row gap-4">
                            <button
                                className="px-6 cursor-pointer py-2 text-sm rounded-full bg-gradient-to-r from-teal-400 to-teal-700 font-light text-white hover:opacity-70 transition-opacity"
                                onClick={() => window.open("https://github.com/Tamil-004?tab=repositories", "_blank")}
                            >
                                View My Works
                            </button>

                            <button
                                className="px-6 cursor-pointer py-2 text-sm rounded-full bg-white/10 backdrop-blur-md font-light text-white hover:opacity-70 transition-opacity"
                                onClick={() => window.open("https://drive.google.com/file/d/1TU-jvadAT-TtjocBTLb2888z_NzjcV6r/view?usp=drive_link", "_blank")}
                            >
                                Download CV
                            </button>


                        </div>
                    </div>
                </div>
            </section>
        </Fragment>
    )
}
export default Hero;