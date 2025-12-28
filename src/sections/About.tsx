import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/Card';

export const About: React.FC = () => {
    return (
        <Section id="about" className="bg-slate-100/50 dark:bg-slate-900/20">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="aspect-square rounded-3xl overflow-hidden glass p-4">
                        <img
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
                            alt="Professional Portrait"
                            className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-500"
                        />
                    </div>
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary-600/10 rounded-full blur-3xl -z-10" />
                </motion.div>

                <div>
                    <SectionHeading
                        title="Driving Growth Through Technical Excellence"
                        subtitle="About Me"
                        centered={false}
                    />

                    <div className="space-y-6 text-lg text-slate-600 dark:text-slate-400">
                        <p>
                            With over 5 years of experience in frontend engineering, I don't just write code—I build solutions that solve real business problems. I help startups and established brands transform complex ideas into high-performing digital products.
                        </p>
                        <p>
                            My approach focuses on <strong>performance, scalability, and user experience</strong>. I believe that a great website should not only look beautiful but also convert visitors into loyal customers.
                        </p>

                        <div className="grid grid-cols-2 gap-6 pt-4">
                            <div className="p-4 rounded-xl glass">
                                <h4 className="text-2xl font-bold text-primary-600">5yr+</h4>
                                <p className="text-sm">Industry Experience</p>
                            </div>
                            <div className="p-4 rounded-xl glass">
                                <h4 className="text-2xl font-bold text-primary-600">50+</h4>
                                <p className="text-sm">Happy Clients</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};
