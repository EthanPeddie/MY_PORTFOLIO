import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ children, className, hover = true, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    'p-6 rounded-2xl glass transition-all duration-300',
                    hover && 'hover:shadow-2xl hover:shadow-primary-500/10 hover:-translate-y-1',
                    className
                )}
                {...props}
            >
                {children}
            </div>
        );
    }
);

Card.displayName = 'Card';

export const MotionCard = motion(Card);

interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    centered?: boolean;
    className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
    title,
    subtitle,
    centered = true,
    className
}) => {
    return (
        <div className={cn(
            'mb-12 space-y-4',
            centered && 'text-center',
            className
        )}>
            <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-primary-600 font-semibold tracking-wider uppercase text-sm"
            >
                {subtitle}
            </motion.p>
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient"
            >
                {title}
            </motion.h2>
        </div>
    );
};
