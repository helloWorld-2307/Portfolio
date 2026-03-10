"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import {
  Moon,
  Sun,
  Download,
  Code,
  Layers,
  Database,
  Wrench,
  Github,
  Linkedin,
  Mail,
  Phone,
  GraduationCap,
  Award,
  ArrowRight,
  Menu,
  X
} from "lucide-react";
import toast from 'react-hot-toast';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data: Record<string, unknown>) => {
    console.log("Form data:", data);
    setIsSubmitting(true);
    try {
      await fetch('https://hook.eu1.make.com/uaey9qv3dub4g4igpix8uv4rlr89gvqf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      toast.success('Message sent successfully!');
      setSubmitted(true);
      reset({ name: '', email: '', message: '' }); // 👈 explicit reset with values
      setTimeout(() => setSubmitted(false), 4000); // hide success after 4s
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleMount = () => {
      setMounted(true);
      const theme = localStorage.getItem("theme");
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (theme === "dark" || (!theme && prefersDark)) {
        document.documentElement.classList.add("dark");
        setIsDark(true);
      } else {
        document.documentElement.classList.remove("dark");
        setIsDark(false);
      }

      const handleScroll = () => {
        setScrolled(window.scrollY > 50);
      };
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    };

    const cleanup = handleMount();
    return cleanup;
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setIsDark(!isDark);
  };

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Work", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen">
      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-sky-500 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Floating Navbar */}
      <nav className={`fixed w-full z-40 transition-all duration-300 ${scrolled ? "py-4 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-b border-gray-200 dark:border-slate-800" : "py-6 bg-transparent"}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-2xl font-extrabold font-['Plus_Jakarta_Sans'] text-slate-900 dark:text-white">
            Prince
          </a>

          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex space-x-6 text-sm font-medium text-slate-600 dark:text-slate-300">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-indigo-500 transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center space-x-4 border-l border-gray-300 dark:border-gray-700 pl-6">
              <button onClick={toggleTheme} className="text-slate-600 dark:text-slate-300 hover:text-indigo-500 transition-transform hover:rotate-12">
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <a href="/resume.pdf" download className="flex items-center space-x-2 text-indigo-500 border border-indigo-500 px-4 py-2 rounded-full hover:bg-indigo-500 hover:text-white transition-colors font-medium text-sm">
                <Download size={16} /> <span>Resume</span>
              </a>
            </div>
          </div>

          <div className="flex items-center space-x-6 md:hidden">
            <button onClick={toggleTheme} className="text-slate-800 dark:text-white hover:text-indigo-500 transition-transform hover:rotate-12">
              {isDark ? <Sun size={22} /> : <Moon size={22} />}
            </button>
            <button className="text-slate-800 dark:text-white" onClick={() => setIsMenuOpen(true)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md flex flex-col justify-center items-center"
          >
            <button className="absolute top-6 right-6 text-slate-800 dark:text-white" onClick={() => setIsMenuOpen(false)}>
              <X size={32} />
            </button>
            <ul className="flex flex-col space-y-8 text-center mb-10 font-['Plus_Jakarta_Sans'] font-bold text-2xl">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i, duration: 0.4 }}
                >
                  <a href={link.href} onClick={() => setIsMenuOpen(false)} className="hover:text-indigo-500 text-slate-800 dark:text-white transition-colors block py-2">
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.a
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.3 }}
              href="/resume.pdf" download
              className="flex items-center space-x-2 bg-indigo-500 text-white px-8 py-4 rounded-full hover:bg-indigo-600 shadow-lg shadow-indigo-500/30 transition-all font-medium text-lg hover:-translate-y-1"
            >
              <Download size={20} /> <span>Download Resume</span>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* HERO SECTION */}
        <section id="hero" className="min-h-screen flex items-center pt-24 pb-8 md:pb-16">
          <div className="max-w-6xl mx-auto px-6 w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-1 max-w-2xl text-center md:text-left"
            >
              <div className="inline-block px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-semibold text-sm mb-6 border border-indigo-100 dark:border-indigo-800/50 mt-8 md:mt-0">
                👋 Hello, I&apos;m
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">
                Prince <br />
                <span className="text-gradient">Yaduwanshi</span>
              </h1>
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-slate-600 dark:text-slate-400 font-medium mb-6">
                Full Stack Developer
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg md:text-xl leading-relaxed mb-8 max-w-lg mx-auto md:mx-0">
                Detail-oriented developer passionate about building efficient, scalable web applications using modern technologies to drive innovation and success.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <a href="#contact" className="flex items-center space-x-2 bg-indigo-500 hover:bg-indigo-600 shadow-lg shadow-indigo-500/30 text-white px-8 py-3 rounded-full font-medium transition-transform hover:-translate-y-1">
                  <span>Hire Me</span> <ArrowRight size={18} />
                </a>
                <a href="#projects" className="flex items-center space-x-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 text-slate-800 dark:text-white px-8 py-3 rounded-full font-medium transition-all hover:-translate-y-1 hover:text-indigo-500">
                  <span>View Work</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: "spring" }}
              className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[450px] xl:h-[450px]"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-sky-500/20 rounded-full blur-3xl animate-pulse"></div>
              <div className="relative w-full h-full rounded-full border-8 border-white/50 dark:border-slate-800/50 shadow-2xl overflow-hidden bg-indigo-50 dark:bg-slate-800">
                {/* Fallback pattern while profile loads */}
                <Image src="/Passport_.png" alt="Prince Yaduwanshi" fill className="object-cover z-10" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-10 lg:py-20 bg-orange-50/50 dark:bg-slate-900/50">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 lg:mb-12"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">About Me</h2>
              <div className="w-16 h-1.5 bg-gradient-to-r from-indigo-500 to-sky-500 rounded-full"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-6 sm:p-8 md:p-12 mb-8 lg:mb-12"
            >
              <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-500 rounded-2xl flex items-center justify-center mb-6">
                <Code size={32} />
              </div>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-700 dark:text-slate-300 leading-relaxed max-w-4xl">
                Motivated and detail-oriented MERN Stack Developer seeking an opportunity to contribute technical skills in full-stack development. Passionate about building highly interactive, beautiful, and performant web applications and continuously learning new technologies.
              </p>

              <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700/50 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">Location</p>
                  <p className="mt-1 font-medium">Indore, India</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">Languages</p>
                  <p className="mt-1 font-medium">Hindi, English</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">Date of Birth</p>
                  <p className="mt-1 font-medium">23/07/2002</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">Experience</p>
                  <p className="mt-1 font-medium">1+ Years</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-10 lg:py-20">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 lg:mb-16"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">My Skills</h2>
              <div className="w-16 h-1.5 bg-gradient-to-r from-indigo-500 to-sky-500 rounded-full"></div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Languages", icon: <Code />,
                  skills: ["JavaScript", "TypeScript", "C/C++", "HTML", "CSS"]
                },
                {
                  title: "Frameworks & Libs", icon: <Layers />,
                  skills: ["Next.js", "React.js", "Node.js", "Express.js", "Tailwind CSS"]
                },
                {
                  title: "Databases", icon: <Database />,
                  skills: ["MongoDB", "MongoDB Atlas", "SQL"]
                },
                {
                  title: "Tools & Automation", icon: <Wrench />,
                  skills: ["Git", "Firebase", "WebSockets", "Zapier", "make.com", "Cloudinary"]
                }
              ].map((category, idx) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card p-6"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="text-indigo-500">{category.icon}</div>
                    <h3 className="text-lg font-bold">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map(skill => (
                      <span key={skill} className="px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-sm font-medium hover:border-indigo-500 hover:text-indigo-500 transition-colors shadow-sm cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="py-10 lg:py-20 bg-orange-50/50 dark:bg-slate-900/50">
          <div className="max-w-4xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 lg:mb-16"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">Experience</h2>
              <div className="w-16 h-1.5 bg-gradient-to-r from-indigo-500 to-sky-500 rounded-full"></div>
            </motion.div>

            <div className="relative border-l-2 border-slate-200 dark:border-slate-700 pl-8 ml-4 space-y-12">
              {[
                {
                  role: "Trainee Software Engineer", company: "Yuvasoft Solutions Pvt. Ltd., Indore",
                  date: "Dec 2025 – Present",
                  desc: "Contributed to web application development using React.js and Node.js, supporting feature implementation, bug resolution, and code optimization to improve application stability."
                },
                {
                  role: "Operations Associate – Reports Dept", company: "MediBuddy, Indore",
                  date: "Sep 2025 – Nov 2025",
                  desc: "Coordinated with multiple state teams to collect and verify reports for corporate healthcare clients, reducing delays in quality checks."
                },
                {
                  role: "MERN Stack Intern", company: "EasyComm Innovations Pvt. Ltd., Indore",
                  date: "Apr 2025 – Jun 2025",
                  desc: "Worked on live Shopify applications, enhancing Frontend and Backend performance using React.js and Node.js. Assisted in deployment and optimization."
                },
                {
                  role: "MERN Stack Intern", company: "Ypsilon IT Solutions Pvt. Ltd., Indore",
                  date: "Oct 2024 – Mar 2025",
                  desc: "Developed full-stack Agile applications, improved UI performance, and integrated RESTful APIs."
                }
              ].map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative glass-card p-6"
                >
                  <div className="absolute -left-[41px] top-6 w-5 h-5 bg-indigo-500 rounded-full border-4 border-orange-50 dark:border-slate-900 shadow"></div>
                  <div className="inline-block px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-bold mb-3">
                    {exp.date}
                  </div>
                  <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                  <h4 className="text-slate-500 dark:text-slate-400 font-medium mb-3">{exp.company}</h4>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{exp.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-10 lg:py-20">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 lg:mb-16"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">Selected Work</h2>
              <div className="w-16 h-1.5 bg-gradient-to-r from-indigo-500 to-sky-500 rounded-full"></div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "E-Commerce Website",
                  desc: "Designed a full-stack shopping platform with cart, checkout, secure payment, user authentication, and an admin dashboard.",
                  tech: ["Next.js", "Express", "MongoDB", "Razorpay"],
                  link: "#", github: "#"
                },
                {
                  title: "Visitor Management System",
                  desc: "Live platform for managing visitors using QR codes and real-time alerts. Incorporated Firebase and WebSockets.",
                  tech: ["React.js", "Firebase", "WebSockets"],
                  link: "#", github: "#"
                },
                {
                  title: "Employee Management System",
                  desc: "Task management tool enabling admins to assign and track tasks with persistent local storage functionality.",
                  tech: ["React.js", "Tailwind CSS", "Context API"],
                  link: "#", github: "#"
                }
              ].map((project, idx) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card flex flex-col h-full overflow-hidden"
                >
                  <div className="p-8 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold mb-3 transition-colors">{project.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-grow">{project.desc}</p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tech.map(t => (
                        <span key={t} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-xs font-semibold text-slate-600 dark:text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="py-10 lg:py-20 bg-indigo-50/30 dark:bg-slate-900/30">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 lg:mb-16"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">Education & Training</h2>
              <div className="w-16 h-1.5 bg-gradient-to-r from-indigo-500 to-sky-500 rounded-full"></div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div>
                <h3 className="flex items-center space-x-3 text-2xl font-bold mb-8 text-slate-800 dark:text-white">
                  <GraduationCap className="text-indigo-500" /> <span>Academic</span>
                </h3>
                <div className="space-y-6">
                  <motion.div whileHover={{ y: -5 }} className="glass-card p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-lg">B.Tech (CS)</h4>
                      <span className="bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 text-xs px-2 py-1 rounded font-bold">2020 - 2024</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">Technocrats Institute of Technology Excellence, RGPV</p>
                    <p className="font-bold text-sm">CGPA: <span className="text-indigo-500">8.01</span></p>
                  </motion.div>

                  <motion.div whileHover={{ y: -5 }} className="glass-card p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-lg">Class XII (PCM)</h4>
                      <span className="bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 text-xs px-2 py-1 rounded font-bold">2019 - 2020</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">Tagore Public Higher Secondary School</p>
                    <p className="font-bold text-sm">Score: <span className="text-indigo-500">77%</span></p>
                  </motion.div>
                </div>
              </div>

              <div>
                <h3 className="flex items-center space-x-3 text-2xl font-bold mb-8 text-slate-800 dark:text-white">
                  <Award className="text-indigo-500" /> <span>Certifications</span>
                </h3>
                <div className="glass-card p-6 space-y-6">
                  {[
                    { title: "MERN Full Stack Training", org: "Universal Informatics, Indore" },
                    { title: "MERN Internship Program", org: "Ypsilon IT Solutions Pvt. Ltd" },
                    { title: "MERN Internship", org: "EasyComm Innovations" }
                  ].map((cert, idx) => (
                    <div key={idx} className={`flex items-start space-x-4 ${idx !== 2 ? "pb-6 border-b border-slate-200 dark:border-slate-700/50" : ""}`}>
                      <div className="w-12 h-12 bg-orange-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-orange-500 flex-shrink-0">
                        <Award size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-base mb-1">{cert.title}</h4>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">{cert.org}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-10 lg:py-20">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card overflow-hidden"
            >
              <div className="grid md:grid-cols-5 h-full">
                <div className="md:col-span-2 bg-indigo-500 p-6 sm:p-10 text-white flex flex-col justify-between">
                  <div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 font-['Plus_Jakarta_Sans']">Let&apos;s Connect</h2>
                    <p className="opacity-80 mb-8 max-w-sm text-sm sm:text-base leading-relaxed">
                      I&apos;m currently looking for new opportunities. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
                    </p>

                    <div className="space-y-6">
                      <a href="mailto:princeyadav1850@gmail.com" className="flex items-center space-x-4 hover:opacity-80 transition-opacity">
                        <Mail className="opacity-70 flex-shrink-0" /> <span className="break-all">princeyadav1850@gmail.com</span>
                      </a>
                      <a href="tel:8889108766" className="flex items-center space-x-4 hover:opacity-80 transition-opacity">
                        <Phone className="opacity-70 flex-shrink-0" /> <span>+91 8889108766</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex space-x-4 mt-10 sm:mt-12">
                    <a href="https://linkedin.com/in/prince237" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors flex-shrink-0">
                      <Linkedin size={18} />
                    </a>
                    <a href="https://github.com/helloWorld-2307" target="_blank" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors flex-shrink-0">
                      <Github size={18} />
                    </a>
                  </div>
                </div>

                <div className="md:col-span-3 p-6 sm:p-10">
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 flex flex-col h-full justify-center">
                    <div className="flex flex-col space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Name</label>
                      <input {...register("name", { required: true })} type="text" placeholder="John Doe" className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow" />
                      {errors.name && <span className="text-red-500 text-xs mt-1">Name is required</span>}
                    </div>
                    <div className="flex flex-col space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Email</label>
                      <input {...register("email", { required: true, pattern: /^\S+@\S+$/i })} type="email" placeholder="john@example.com" className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow" />
                      {errors.email?.type === 'required' && <span className="text-red-500 text-xs mt-1">Email is required</span>}
                      {errors.email?.type === 'pattern' && <span className="text-red-500 text-xs mt-1">Valid email is required</span>}
                    </div>
                    <div className="flex flex-col space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Message</label>
                      <textarea {...register("message", { required: true })} rows={4} placeholder="Hello Prince..." className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"></textarea>
                      {errors.message && <span className="text-red-500 text-xs mt-1">Message is required</span>}
                    </div>
                    <button type="submit"
                      disabled={isSubmitting}
                      className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-indigo-500/30 transition-transform hover:-translate-y-1 mt-4">
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="py-8 border-t border-slate-200 dark:border-slate-800 text-center">
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          Turning ideas into reality, one line at a time. — Prince Yaduwanshi © 2026
        </p>
      </footer>
    </div>
  );
}
