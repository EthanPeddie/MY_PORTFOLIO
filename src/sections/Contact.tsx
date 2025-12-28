import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/Card';
import { Button } from '../components/Button';
import { HiMail, HiLocationMarker } from 'react-icons/hi';
import { SiGithub, SiLinkedin, SiX } from 'react-icons/si';

export const Contact: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState<'' | 'sending' | 'success'>('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        // Simulate form submission
        setTimeout(() => {
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
        }, 2000);
    };

    return (
        <Section id="contact">
            <SectionHeading
                title="Let's Build Something Great"
                subtitle="Contact"
            />

            <div className="grid lg:grid-cols-2 gap-16">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="space-y-8">
                        <h3 className="text-3xl font-bold">Get in touch</h3>
                        <p className="text-lg text-slate-600 dark:text-slate-400">
                            I'm always looking for interesting projects. If you have any questions or just want to say hi, feel free to reach out.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-xl bg-primary-600/10 flex items-center justify-center text-primary-600">
                                    <HiMail size={24} />
                                </div>
                                <div>
                                    <p className="text-xs uppercase font-bold tracking-widest opacity-60">Email</p>
                                    <p className="font-semibold">hello@example.com</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-xl bg-primary-600/10 flex items-center justify-center text-primary-600">
                                    <HiLocationMarker size={24} />
                                </div>
                                <div>
                                    <p className="text-xs uppercase font-bold tracking-widest opacity-60">Location</p>
                                    <p className="font-semibold">Remote / Worldwide</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8 flex items-center space-x-4">
                            {[SiGithub, SiLinkedin, SiX].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-12 h-12 rounded-xl glass flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-primary-600 hover:scale-110 transition-all"
                                >
                                    <Icon size={24} />
                                </a>
                            ))}
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="p-8 rounded-3xl glass shadow-2xl relative"
                >
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-2">
                            <label className="text-sm font-bold uppercase tracking-widest opacity-60">Name</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-primary-600 outline-none transition-colors"
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold uppercase tracking-widest opacity-60">Email</label>
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-primary-600 outline-none transition-colors"
                                placeholder="john@example.com"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold uppercase tracking-widest opacity-60">Message</label>
                            <textarea
                                rows={4}
                                required
                                value={formData.message}
                                onChange={e => setFormData({ ...formData, message: e.target.value })}
                                className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-primary-600 outline-none transition-colors resize-none"
                                placeholder="Tell me about your project..."
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            isLoading={status === 'sending'}
                            variant={status === 'success' ? 'secondary' : 'primary'}
                        >
                            {status === 'success' ? 'Message Sent!' : 'Send Message'}
                        </Button>
                    </form>
                </motion.div>
            </div>
        </Section>
    );
};
