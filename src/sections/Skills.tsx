import React from 'react';
import { Section } from '../components/Section';
import { SectionHeading, MotionCard } from '../components/Card';
import { SiReact, SiTypescript, SiTailwindcss, SiNextdotjs, SiFramer, SiGithub, SiRedux, SiJavascript } from 'react-icons/si';
import { cn } from '../utils/cn';

const skills = [
    { name: 'React', icon: SiReact, color: 'text-blue-400' },
    { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-600' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-400' },
    { name: 'Next.js', icon: SiNextdotjs, color: 'text-slate-900 dark:text-white' },
    { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-400' },
    { name: 'Framer Motion', icon: SiFramer, color: 'text-purple-500' },
    { name: 'Redux / Zustand', icon: SiRedux, color: 'text-purple-600' },
    { name: 'GitHub', icon: SiGithub, color: 'text-slate-800 dark:text-slate-200' },
];

export const Skills: React.FC = () => {
    return (
        <Section id="skills">
            <SectionHeading
                title="Tools of My Trade"
                subtitle="Skills"
            />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {skills.map((skill, index) => (
                    <MotionCard
                        key={skill.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex flex-col items-center justify-center space-y-4 py-10"
                    >
                        <skill.icon className={cn('text-5xl transition-transform group-hover:scale-110', skill.color)} />
                        <h3 className="font-bold">{skill.name}</h3>
                    </MotionCard>
                ))}
            </div>
        </Section>
    );
};
