import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../components/Section';
import { SectionHeading, Card } from '../components/Card';
import { HiCheckCircle, HiChatAlt2, HiLightningBolt, HiCode } from 'react-icons/hi';

const reasons = [
    {
        title: 'Clean & Scalable Code',
        description: 'I write maintainable, documentable code that your team can easily pick up.',
        icon: HiCode,
    },
    {
        title: 'Clear Communication',
        description: 'Weekly updates, async-friendly workflows, and transparency at every step.',
        icon: HiChatAlt2,
    },
    {
        title: 'High Performance',
        description: 'Websites that score 90+ on Lighthouse and deliver instant experiences.',
        icon: HiLightningBolt,
    },
    {
        title: 'On-Time Delivery',
        description: 'Strict adherence to deadlines and realistic sprint planning.',
        icon: HiCheckCircle,
    },
];

export const WhyHireMe: React.FC = () => {
    return (
        <Section id="why-hire" className="bg-primary-600/5">
            <SectionHeading
                title="Why Work With Me?"
                subtitle="Collaboration"
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {reasons.map((reason, index) => (
                    <motion.div
                        key={reason.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card hover={false} className="h-full border-none shadow-sm">
                            <reason.icon className="text-3xl text-primary-600 mb-4" />
                            <h3 className="text-xl font-bold mb-2">{reason.title}</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm">
                                {reason.description}
                            </p>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="mt-16 p-8 rounded-3xl glass text-center border-primary-600/20"
            >
                <p className="text-xl font-medium mb-6">Ready to see how I can help your team?</p>
                <a href="#contact" className="text-primary-600 font-bold hover:underline">
                    Schedule a discovery call →
                </a>
            </motion.div>
        </Section>
    );
};
