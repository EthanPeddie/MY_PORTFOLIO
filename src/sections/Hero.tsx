import React from 'react';
import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import { Button } from '../components/Button';
import { Section } from '../components/Section';

export const Hero: React.FC = () => {
    return (
        <Section id="home" className="min-h-screen flex items-center pt-32 pb-16">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
                <div className="absolute top-[20%] left-[10%] w-[30%] h-[30%] bg-primary-500/10 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-[20%] right-[10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-bold mb-6"
                    >
                        🚀 Open for freelance projects
                    </motion.div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
                        Building <span className="text-primary-600">Scalable</span> <br />
                        Digital Experiences
                    </h1>

                    <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-xl">
                        Senior Frontend Engineer specializing in building production-ready SaaS applications and high-converting web experiences that grow your business.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button size="lg" className="group" onClick={() => window.location.href = '#contact'}>
                            Start a Project
                            <HiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        <Button variant="secondary" size="lg" onClick={() => window.location.href = '#projects'}>
                            View Portfolio
                        </Button>
                    </div>

                    <div className="mt-12 flex items-center space-x-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        <div className="text-center">
                            <p className="text-2xl font-bold font-display">50+</p>
                            <p className="text-[10px] uppercase tracking-widest font-semibold">Projects</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold font-display">5y+</p>
                            <p className="text-[10px] uppercase tracking-widest font-semibold">Experience</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold font-display">100%</p>
                            <p className="text-[10px] uppercase tracking-widest font-semibold">Success</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative hidden lg:block"
                >
                    <div className="relative z-10 p-8 rounded-3xl glass shadow-2xl overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 to-blue-500" />
                        <div className="h-[400px] w-full rounded-2xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000"
                                alt="Developer working"
                                className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-primary-600/10 group-hover:bg-transparent transition-colors" />
                        </div>

                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute -bottom-6 -left-6 p-4 rounded-xl glass shadow-xl max-w-[180px]"
                        >
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center overflow-hidden shrink-0">
                                    <img src="https://i.pravatar.cc/40?img=33" alt="Client" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold leading-tight">Project Delivered!</p>
                                    <p className="text-[8px] text-slate-500">"Exceptional work quality."</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-500/20 rounded-full blur-3xl" />
                    <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl" />
                </motion.div>
            </div>
        </Section>
    );
};
