import React from 'react';
import { cn } from '../utils/cn';

interface SectionProps {
    id?: string;
    children: React.ReactNode;
    className?: string;
    containerClassName?: string;
}

export const Section: React.FC<SectionProps> = ({
    id,
    children,
    className,
    containerClassName
}) => {
    return (
        <section
            id={id}
            className={cn('py-24 relative overflow-hidden', className)}
        >
            <div className={cn('container mx-auto px-6', containerClassName)}>
                {children}
            </div>
        </section>
    );
};
