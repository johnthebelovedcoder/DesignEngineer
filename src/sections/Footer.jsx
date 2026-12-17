import React from 'react';
import { Container } from '../components/Layout';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-12 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-[#0A0A0A]">
            <Container>
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-center md:text-left">
                        <span className="block text-xl font-bold mb-1 dark:text-white">Timilehin Oripeloye</span>
                        <span className="text-sm text-gray-400">© {currentYear} — Design Engineer (Web & Mobile)</span>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-6 text-sm text-gray-400 font-medium">
                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <a
                                href="mailto:timilehinoripeloye@gmail.com"
                                className="hover:text-black dark:hover:text-white transition-colors"
                            >
                                Email
                            </a>
                            <div className="w-1 h-1 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                            <a
                                href="https://www.linkedin.com/in/oripeloye-timilehin-6a2835156/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-black dark:hover:text-white transition-colors"
                            >
                                LinkedIn
                            </a>
                            <div className="w-1 h-1 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                            <a
                                href="https://github.com/johnthebelovedcoder"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-black dark:hover:text-white transition-colors"
                            >
                                GitHub
                            </a>
                            <div className="w-1 h-1 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                            <span>Built with React, Vite and Tailwind</span>
                        </div>
                    </div>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;
