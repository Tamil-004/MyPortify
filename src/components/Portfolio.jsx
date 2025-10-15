import React from 'react';
import { portfolioItems } from '../data/data';
import { motion } from "framer-motion";
import GreenWaves from './utils/GreenWaves'; // import the green wave canvas

const Portfolio = () => {
  return (
    <section 
      id="portfolio"
      className="relative py-20 px-6 bg-gradient-to-r from-[#01191d] to-[#022c2b] overflow-hidden"
    >
      {/* Green animated waves */}
      <GreenWaves />

      <div className='container mx-auto relative z-10'>
        <h2 className='text-3xl font-bold text-center mb-2 text-gray-300'>
          My<span className='text-outline'> Projects</span>
        </h2>
        <p className='text-gray-500 text-center mb-12'>
          Building ideas into impactful digital solutions through code and design.
        </p>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {portfolioItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className='bg-white/10 backdrop-blur-md rounded-xl overflow-hidden border border-white/10 block'
              whileHover={{
                scale: 1.05,
                y: -5,
                boxShadow: "0 15px 25px rgba(0, 255, 100, 0.2)",
                background: "rgba(255, 255, 255, 0.05)", // safe background
                border: "1px solid rgba(255, 255, 255, 0.1)"
              }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <div className='h-48 overflow-hidden'>
                <img
                  src={item.image}
                  className="w-full h-full object-cover transition-transform hover:scale-105"
                  alt={item.title}
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-lg text-white">{item.title}</h3>
                <p className="text-slate-400 mt-2">{item.category}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
