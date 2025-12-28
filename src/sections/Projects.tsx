import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/Card';
import { HiExternalLink, HiCode } from 'react-icons/hi';
import { cn } from '../utils/cn';

const projects = [
    {
        title: 'E-Commerce Platform Rebuild',
        problem: 'Low conversion rates and slow page loads (5s+).',
        solution: 'Migrated to Next.js with optimized image handling and ISR.',
        outcome: '40% increase in conversions and <1s load times.',
        tech: ['Next.js', 'Tailwind', 'Stripe', 'Supabase'],
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000',
    },
    {
        title: 'FinTech Dashboard',
        problem: 'Complex data visualization was overwhelming for users.',
        solution: 'Implemented high-performance charts and simplified UX flow.',
        outcome: 'Reduced user support tickets by 60%.',
        tech: ['React', 'TypeScript', 'Recharts', 'Framer Motion'],
        image: 'https://images.unsplash.com/photo-1551288049-bbda48658a7d?auto=format&fit=crop&q=80&w=1000',
    },
    {
        title: 'Real Estate SaaS',
        problem: 'Manual entry was prone to errors and slow.',
        solution: 'Automated data pipelines and intuitive property management UI.',
        outcome: 'Saved 20+ hours/week for property managers.',
        tech: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1000',
    },
];

export const Projects: React.FC = () => {
    return (
        <Section id="projects">
            <SectionHeading
                title="Case Studies & Success Stories"
                subtitle="Portfolio"
            />

            <div className="space-y-20">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className={cn(
                            "grid lg:grid-cols-2 gap-12 items-center",
                            index % 2 === 1 ? "lg:flex-row-reverse" : ""
                        )}
                    >
                        <div className={cn(index % 2 === 1 ? "lg:order-2" : "")}>
                            <div className="relative group overflow-hidden rounded-3xl glass p-2 shadow-2xl">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full aspect-video object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-primary-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <div className="flex space-x-4">
                                        <button className="p-4 rounded-full bg-white text-slate-900 shadow-xl hover:scale-110 transition-transform">
                                            <HiExternalLink size={24} />
                                        </button>
                                        <button className="p-4 rounded-full bg-white text-slate-900 shadow-xl hover:scale-110 transition-transform">
                                            <HiCode size={24} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h3 className="text-3xl font-bold">{project.title}</h3>

                            <div className="space-y-4">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-widest text-primary-600">The Problem</span>
                                    <p className="text-slate-600 dark:text-slate-400">{project.problem}</p>
                                </div>
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-widest text-primary-600">The Solution</span>
                                    <p className="text-slate-600 dark:text-slate-400">{project.solution}</p>
                                </div>
                                <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                                    <span className="text-xs font-bold uppercase tracking-widest text-green-600">The Outcome</span>
                                    <p className="font-semibold">{project.outcome}</p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {project.tech.map(t => (
                                    <span key={t} className="px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-xs font-medium">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
};
