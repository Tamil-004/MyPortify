import React, { useState, useEffect } from "react";
import {
  FaAngular,
  FaBootstrap,
  FaCss3Alt,
  FaFacebook,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaReact,
  FaSass,
  FaFigma
} from "react-icons/fa";
import { BsTwitter, BsWhatsapp } from "react-icons/bs";
import { LiaLinkedin } from "react-icons/lia";
import { ImInstagram } from "react-icons/im";
import { MdEmail, MdOutlineSettingsApplications } from "react-icons/md";
import { PiPhone } from "react-icons/pi";
import { CiLocationArrow1 } from "react-icons/ci";
import {
  SiC,
  SiCplusplus,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNetlify,
  SiPostgresql,
  SiPostman,
  SiRedux,
  SiSpring,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import {
  GiMaterialsScience,
  GiNorthStarShuriken,
  GiSandsOfTime,
} from "react-icons/gi";
import { DiJava, DiPython, DiVisualstudio } from "react-icons/di";
import { TbBrandCSharp } from "react-icons/tb";
import { IoIosStarOutline } from "react-icons/io";
import hhq from "../assets/hhq.jpeg";
import Avatar from "../assets/Avatar.png";
import XO from "../assets/XO.jpg";
import tts from "../assets/tts.png";
export const skillsData = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> , link: "https://simpli-web.app.link/e/xhRYnu5PtXb"  },
      { name: "CSS", icon: <FaCss3Alt className="text-blue-500" />, link: "https://simpli-web.app.link/e/xhRYnu5PtXb" },
      //{ name: "SASS", icon: <FaSass className="text-pink-400" /> },
      { name: "JavaScript", icon: <FaJs className="text-yellow-400" />, link: "https://simpli-web.app.link/e/Sy9RQW7PtXb"  },
      { name: "React JS", icon: <FaReact className="text-cyan-400" />, link: "https://simpli-web.app.link/e/PRosSrwqDWb" },
      { name: "Ux Design", icon: <FaFigma className="text-cyan-400" />, link: "https://coursera.org/share/0b6fcd0d7e63753d91711f4f329b9c2e" },
      //{ name: "Angular", icon: <FaAngular className="text-red-500" /> },
      //{ name: "Redux", icon: <SiRedux className="text-purple-500" /> },
      //{ name: "Next JS", icon: <RiNextjsFill className="text-white"/> },
      {
        name: "Tailwind CSS",
        icon: <RiTailwindCssFill className="text-teal-400" />,
       link: "https://simpli-web.app.link/e/xhRYnu5PtXb"
      },
      /*{
        name: "GSAP",
        icon: <MdOutlineSettingsApplications className="text-green-500" />,
      },*/
      /*{
        name: "Material UI",
        icon: <GiMaterialsScience className="text-blue-400" />,
      },
      { name: "Bootstrap", icon: <FaBootstrap className="text-purple-600" /> },*/
    ],
  },
  /*{
    title: "Backend",
    skills: [
      { name: "Spring Boot", icon: <SiSpring className="text-green-600" /> },
      { name: "Node JS", icon: <FaNodeJs className="text-green-400" /> },
      { name: "Express JS", icon: <SiExpress className="text-gray-300" /> },
      { name: "MySQL", icon: <SiMysql className="text-blue-400" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
      { name: "Firebase", icon: <SiFirebase className="text-yellow-500" /> },
      { name: "PostgreSQL", icon: <SiPostgresql className="text-sky-500" /> },
    ],
  },*/
  {
    title: "Languages",
    skills: [
      //{ name: "C", icon: <SiC className="text-blue-400" /> },
     // { name: "C++", icon: <SiCplusplus className="text-blue-500" /> },
      { name: "Java", icon: <DiJava className="text-red-600" />},
      { name: "Python", icon: <DiPython className="text-yellow-400" />,link: "https://www.guvi.in/share-certificate/1761H0W697n0aw976K"  },
      //{ name: "C#", icon: <TbBrandCSharp className="text-purple-400" /> },
      {
        name: "JavaScript",
        icon: <SiJavascript className="text-yellow-400" />,
        link: "https://simpli-web.app.link/e/Sy9RQW7PtXb"
      },
     /* { name: "TypeScript", icon: <SiTypescript className="text-blue-400" /> },*/
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: <SiGit className="text-orange-500" />, link: "https://simpli-web.app.link/e/xhRYnu5PtXb" },
      { name: "GitHub", icon: <SiGithub className="text-white" /> , link: "https://simpli-web.app.link/e/xhRYnu5PtXb"},
      { name: "VS Code", icon: <DiVisualstudio className="text-blue-500" /> , link: "https://simpli-web.app.link/e/xhRYnu5PtXb"},
      //{ name: "Postman", icon: <SiPostman className="text-orange-400" /> },
     //{ name: "Vercel", icon: <SiVercel className="text-white" /> },
      //{ name: "Netlify", icon: <SiNetlify className="text-teal-400" /> },
      { name: "Figma", icon: <SiFigma className="text-pink-500" />, link: "https://coursera.org/share/0b6fcd0d7e63753d91711f4f329b9c2e" },
    ],
  },
];

// Navigation data
export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "portfolio", label: "Projects" },
  //{ id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

// Testimonials data
export const testimonials = [
  {
    name: "Sarah Johnson",
    position: "CEO, TechStart",
    content:
      '"Imam delivered exceptional work on our website redesign. His attention to detail and communication throughout the project was impressive."',
    image: hhq
  },
  {
    name: "Michael Chen",
    position: "Product Manager, InnovateCo",
    content:
      '"Working with Imam was a great experience. He transformed our complex requirements into a beautiful, user-friendly interface."',
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
  },
  {
    name: "David Wilson",
    position: "Founder, StartupHub",
    content:
      '"Imam\'s technical skills and creative design solutions helped us create an engaging platform that our users love. Highly recommended!"',
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
  },
];

// Portfolio data
export const portfolioItems = [
  {
    title: "AI-Friendly-Avatar-Chatbot",
    category: "Avatar Chatbot Creation",
    image: Avatar,
    link: "https://github.com/Tamil-004/AI-Friendly-Avatar-Chatbot",
  },
  {
    title: "TIC-TAC-TOE-GAME",
    category: "Application Development",
    image:
      XO,
      link: "https://github.com/Tamil-004/TIC-TAC-TOE-GAME",
  },
  {
    title: "Text-to-Speech-generator-and-Downloader",
    category: "Web Development(MiniProject)",
    image:
     tts ,
     link: "https://github.com/Tamil-004/Text-to-Speech-generator-and-Downloader-",
  },
];
export const experiences = [
  {
    id: 1,
    company: "Webverse Digital",
    logo: <GiSandsOfTime />, // replace with actual logo
    title: "Fullstack Developer",
    period: "April 2024 - Present",
    description:
      "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React JS",
      "TypeScript",
      "Node JS",
      "Tailwind CSS",
      "MongoDB",
      "Redux",
      "Next JS",
    ],
  },
  {
    id: 2,
    company: "Agumentik Group of Companies",
    logo: <IoIosStarOutline />, // replace with actual logo
    title: "Fullstack Engineer",
    period: "July 2023 - March 2024",
    description:
      "Contributed to innovative projects as a Fullstack Engineer, leading both frontend and backend development using modern technologies.",
    skills: ["React JS", "Node JS", "Express", "MongoDB"],
  },
];