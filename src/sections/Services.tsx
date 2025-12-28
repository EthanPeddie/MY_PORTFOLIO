import React from 'react';
import { Section } from '../components/Section';
import { SectionHeading, MotionCard } from '../components/Card';
import { HiCode, HiDeviceMobile, HiPencilAlt, HiLightningBolt, HiRefresh } from 'react-icons/hi';

const services = [
    {
        title: 'Web App Development',
        description: 'Building industry-standard SaaS platforms and dashboards using React and Next.js.',
        benefit: 'Scalable systems that grow with your user base.',
        icon: HiCode,
    },
    {
        title: 'Mobile Solutions',
        description: 'Cross-platform mobile apps for iOS and Android using React Native.',
        benefit: 'Reach your customers anywhere with a single codebase.',
        icon: HiDeviceMobile,
    },
    {
        title: 'UI/UX Implementation',
        description: 'Translating complex designs into pixel-perfect, responsive frontend code.',
        benefit: 'Flawless presentation that builds brand trust.',
        icon: HiPencilAlt,
    },
    {
        title: 'Performance Audit',
        description: 'Optimizing existing applications for speed, SEO, and Core Web Vitals.',
        benefit: 'Higher rankings and better user retention.',
        icon: HiLightningBolt,
    },
    {
        title: 'Maintenance & Scaling',
        description: 'Long-term support and feature implementation for growing products.',
        benefit: 'Peace of mind while you focus on your business.',
        icon: HiRefresh,
    },
];

export const Services: React.FC = () => {
    return (
        <Section id="services" className="bg-slate-100/50 dark:bg-slate-900/20">
            <SectionHeading
                title="Tailored Solutions for Your Business"
                subtitle="Services"
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <MotionCard
                        key={service.title}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex flex-col h-full"
                    >
                        <div className="w-12 h-12 rounded-xl bg-primary-600/10 flex items-center justify-center text-primary-600 mb-6">
                            <service.icon size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-4 flex-grow">
                            {service.description}
                        </p>
                        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                            <p className="text-xs font-bold uppercase tracking-wider text-primary-600">
                                Key Benefit
                            </p>
                            <p className="text-sm font-medium">{service.benefit}</p>
                        </div>
                    </MotionCard>
                ))}
            </div>
        </Section>
    );
};
