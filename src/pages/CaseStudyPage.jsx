import React, { useLayoutEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Section } from '../components/Layout';
import { Button } from '../components/Button';
import { Navbar } from '../components/Navbar';
import { projects } from '../data/content';
import Footer from '../sections/Footer';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronRight, Layout as LayoutIcon, Target, Zap, Briefcase, Github, ExternalLink } from 'lucide-react';

const BASE = import.meta.env.BASE_URL;

const CaseStudyPage = () => {
    const { id } = useParams();
    const index = projects.findIndex(p => p.slug === id || String(p.id) === String(id));
    const project = index === -1 ? null : projects[index];

    // Land at the top of every case study, regardless of where the previous
    // page was scrolled to. Runs before paint so there is no visible jump.
    useLayoutEffect(() => {
        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
        }
        window.scrollTo(0, 0);
    }, [id]);

    if (!project) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-white dark:bg-[#0A0A0A] dark:text-white">
                <p className="text-lg">That case study doesn’t exist.</p>
                <Link to="/" className="text-accent font-semibold underline underline-offset-4">Back to the work</Link>
            </div>
        );
    }

    const { metadata, caseStudy } = project;
    const nextProject = projects[(index + 1) % projects.length];
    const hasNext = projects.length > 1;
    // Phone screenshots are portrait; show them smaller and more per row so the
    // gallery does not become a column of very tall images.
    const isMobileProduct = project.deviceType === 'mobile';

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="min-h-screen bg-white dark:bg-[#0A0A0A] dark:text-white"
        >
            <Navbar />

            {/* Hero */}
            <header className="pt-32 pb-20 bg-gray-50 dark:bg-[#111] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 dark:opacity-20 pointer-events-none">
                    <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent blur-[120px]" />
                    <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500 blur-[100px]" />
                </div>

                <Container className="relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex items-center gap-4 mb-8 flex-wrap">
                            <Link to="/" className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-accent transition-colors uppercase tracking-widest">
                                <ArrowLeft size={16} />
                                Back to work
                            </Link>
                            <span className="w-12 h-[1px] bg-gray-300 dark:bg-gray-700" />
                            <div className="flex flex-wrap gap-2">
                                {project.tags.map(tag => (
                                    <span key={tag} className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent border border-accent/30 px-3 py-1 rounded-full">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-16">
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-[1.05] tracking-tight dark:text-white">
                                    {project.title}
                                </h1>
                                <p className="text-xl text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
                                    {project.description}
                                </p>
                            </div>
                            <div className="flex flex-col items-start gap-3 lg:items-end">
                              <div className="flex flex-wrap gap-4 lg:justify-end">
                                {project.liveLink && (
                                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                                        <Button className="px-8 py-4 bg-black dark:bg-white dark:text-black uppercase font-bold tracking-widest text-xs">
                                            Visit the live product
                                            <ExternalLink className="ml-2 w-4 h-4" />
                                        </Button>
                                    </a>
                                )}
                                {project.link && (
                                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                                        <Button variant="secondary" className="px-8 py-4 uppercase font-bold tracking-widest text-xs">
                                            Source code
                                            <Github className="ml-2 w-4 h-4" />
                                        </Button>
                                    </a>
                                )}
                              </div>
                                {project.liveNote && (
                                    <p className="text-xs text-gray-400 max-w-xs lg:text-right">
                                        {project.liveNote}
                                    </p>
                                )}
                                {!project.liveLink && project.access && (
                                    <p className="text-xs uppercase tracking-[0.18em] text-gray-400 max-w-xs lg:text-right">
                                        {project.access}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-y border-gray-200 dark:border-gray-800">
                            <div>
                                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-3">Client</span>
                                <span className="text-lg font-bold text-black dark:text-white">{metadata?.client || "Self-initiated"}</span>
                            </div>
                            <div>
                                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-3">Industry</span>
                                <span className="text-lg font-bold text-black dark:text-white">{metadata?.industry || "SaaS"}</span>
                            </div>
                            <div>
                                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-3">Product</span>
                                <span className="text-lg font-bold text-black dark:text-white">{metadata?.type || "Product"}</span>
                            </div>
                            <div>
                                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-3">Timeline</span>
                                <span className="text-lg font-bold text-black dark:text-white">{metadata?.year || "—"}</span>
                            </div>
                        </div>

                        {metadata?.studio && (
                            <p className="pt-6 text-xs uppercase tracking-[0.2em] text-gray-400">
                                Delivered via {metadata.studio}
                            </p>
                        )}
                    </motion.div>
                </Container>
            </header>

            {/* Lead image */}
            <Section className="py-0 -mt-10 mb-20">
                <Container>
                    <motion.figure
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-[#222] bg-gray-100 dark:bg-[#111]"
                    >
                        <img
                            src={`${BASE}${project.image}`}
                            alt={`${project.title} — main interface`}
                            width="1920"
                            height="1080"
                            decoding="async"
                            className="w-full h-auto block"
                        />
                    </motion.figure>
                </Container>
            </Section>

            {/* Narrative */}
            <Section className="pt-0">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
                            <div className="p-8 bg-gray-50 dark:bg-[#111] rounded-3xl border border-gray-100 dark:border-gray-800">
                                <h2 className="text-2xl font-bold mb-8 tracking-tight dark:text-white">The brief</h2>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-10 text-lg">
                                    {caseStudy?.overview || project.description}
                                </p>
                                <div className="space-y-8">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                                            <Target className="text-accent w-5 h-5" />
                                        </div>
                                        <div>
                                            <span className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Goal</span>
                                            <span className="text-sm font-semibold dark:text-white leading-snug">{caseStudy?.goal}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center shrink-0">
                                            <LayoutIcon className="text-red-500 w-5 h-5" />
                                        </div>
                                        <div>
                                            <span className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Hard part</span>
                                            <span className="text-sm font-semibold dark:text-white leading-snug">{caseStudy?.challenge}</span>
                                        </div>
                                    </div>
                                    {caseStudy?.strategy && (
                                        <div className="flex items-start gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center shrink-0">
                                                <Briefcase className="text-green-500 w-5 h-5" />
                                            </div>
                                            <div>
                                                <span className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Approach</span>
                                                <span className="text-sm font-semibold dark:text-white leading-snug">{caseStudy.strategy}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-8 space-y-24 py-8">
                            {caseStudy?.sections.map((section, idx) => (
                                <section key={idx} className="relative">
                                    <h3 className="text-2xl md:text-3xl font-bold mb-6 tracking-tight dark:text-white">
                                        {section.title}
                                    </h3>
                                    <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-10">
                                        {section.content}
                                    </p>

                                    {section.list && (
                                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                                            {section.list.map((item, i) => (
                                                <li key={i} className="flex items-start gap-4 p-5 bg-white dark:bg-[#111] rounded-2xl border border-gray-100 dark:border-gray-800">
                                                    <div className="w-2 h-2 mt-2 rounded-full bg-accent shrink-0" />
                                                    <span className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {section.impact && (
                                        <div className="p-10 bg-black dark:bg-[#111] rounded-[2rem] text-white shadow-2xl relative overflow-hidden">
                                            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full -translate-y-32 translate-x-32 blur-[80px]" />
                                            <div className="flex items-center gap-4 mb-6 relative z-10">
                                                <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center">
                                                    <Zap className="text-black fill-black w-5 h-5" />
                                                </div>
                                                <span className="text-xs uppercase tracking-[0.3em] font-bold text-gray-400">Result</span>
                                            </div>
                                            <h4 className="text-3xl md:text-4xl font-bold mb-4 leading-tight tracking-tight relative z-10">{section.impact.metric}</h4>
                                            <p className="text-gray-400 text-lg leading-relaxed relative z-10">{section.impact.description}</p>
                                        </div>
                                    )}
                                </section>
                            ))}

                            {project.gallery && project.gallery.length > 1 && (
                                <div className="relative pt-4">
                                    <h3 className="text-2xl md:text-3xl font-bold mb-8 tracking-tight dark:text-white">
                                        Screens
                                    </h3>
                                    <div className={isMobileProduct
                                        ? "grid grid-cols-2 lg:grid-cols-4 gap-5"
                                        : "grid grid-cols-1 md:grid-cols-2 gap-8"}
                                    >
                                        {project.gallery.map((img, i) => (
                                            <figure
                                                key={i}
                                                className="rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-lg bg-gray-50 dark:bg-[#111]"
                                            >
                                                <img
                                                    src={`${BASE}${img}`}
                                                    alt={`${project.title} — screen ${i + 1}`}
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="w-full h-auto block"
                                                />
                                            </figure>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </Container>
            </Section>

            {/* Next project */}
            {hasNext && (
                <section className="py-28 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-[#0C0C0C]">
                    <Container>
                        <div className="flex flex-col items-center text-center">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.4em] mb-8 px-6 py-2 border border-gray-200 dark:border-gray-800 rounded-full">Next case study</span>
                            <h2 className="text-4xl md:text-6xl font-bold mb-10 tracking-tight dark:text-white leading-tight max-w-3xl">
                                {nextProject.title}
                            </h2>
                            <Link to={`/project/${nextProject.slug || nextProject.id}`}>
                                <Button className="group uppercase px-10 py-4 bg-black dark:bg-white dark:text-black border-none text-xs font-bold tracking-widest">
                                    Read it
                                    <ChevronRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </Link>
                        </div>
                    </Container>
                </section>
            )}

            <Footer />
        </motion.div>
    );
};

export default CaseStudyPage;
