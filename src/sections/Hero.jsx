import React from 'react';
import { Container, Section } from '../components/Layout';
import { Button } from '../components/Button';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/content';

const Hero = () => {
    return (
        <Section id="hero" className="flex items-center min-h-[80vh]">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full @container"
                >
                    <span className="inline-block text-accent font-semibold tracking-wider uppercase text-sm mb-6 italic">
                        {personalInfo.title}
                    </span>
                    {/* Sized against the column, not the viewport, so the name fills the
                        measure at every width instead of only the ones a vw value
                        happens to suit. The 7rem cap stops it growing once the
                        column itself stops at max-w-7xl. */}
                    <h1 className="text-[clamp(2.5rem,9.4cqw,7rem)] font-bold mb-8 leading-[1.05] uppercase italic dark:text-white">
                        {personalInfo.name}
                    </h1>
                    {/* Same idea as the name: grow the type so each line reaches the right
                        edge, rather than letting the line run longer. Both lines are about
                        75 characters, so at this size they fill the column and still sit
                        inside a readable measure. */}
                    <p className="text-[clamp(1.25rem,2.62cqw,2rem)] text-gray-600 dark:text-gray-300 mb-10 leading-[1.4] italic">
                        I design user experiences and ship them to production across web and mobile.
                        <span className="text-black dark:text-white font-medium not-italic block mt-2">5+ years blending product design, design systems, and frontend engineering.</span>
                    </p>
                    <p className="flex flex-wrap items-center gap-2 text-[clamp(0.875rem,1.44cqw,1.0625rem)] text-gray-500 dark:text-gray-400 mb-10 -mt-4">
                        <span className="w-2 h-2 rounded-full bg-green-500" aria-hidden="true" />
                        {personalInfo.availability} · {personalInfo.location} · {personalInfo.timezone}
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Button href="#work">
                            View Work
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                        <Button variant="secondary" href="#experience">
                            View Experience
                        </Button>
                        <Button variant="secondary" href="#contact">
                            Contact Me
                        </Button>
                    </div>
                </motion.div>
            </Container>
        </Section>
    );
};

export default Hero;
