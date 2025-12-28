import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="py-12 border-t border-slate-200 dark:border-slate-800">
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
                <p className="text-slate-500 text-sm">
                    © {new Date().getFullYear()} Freelancer Portfolio. All rights reserved.
                </p>
                <div className="flex items-center space-x-6 mt-4 md:mt-0">
                    <a href="#" className="text-sm text-slate-500 hover:text-primary-600">Privacy Policy</a>
                    <a href="#" className="text-sm text-slate-500 hover:text-primary-600">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};
