import { Link } from 'react-router-dom';
import { ArrowUpRight, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const BASE = import.meta.env.BASE_URL;

export const ProjectCard = ({ project, index = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: Math.min(index, 2) * 0.08 }}
        >
            <Link
                to={`/project/${project.slug || project.id}`}
                className="group relative block py-12 md:py-16 border-b border-gray-100 dark:border-gray-900 last:border-none"
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Preview */}
                    <div className="lg:col-span-7 order-first">
                        <div className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 aspect-[16/10]">
                            <img
                                src={`${BASE}${project.image}`}
                                alt={`${project.title} interface`}
                                width="1600"
                                height="1000"
                                loading={index === 0 ? "eager" : "lazy"}
                                decoding="async"
                                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                            />
                        </div>
                    </div>

                    {/* Detail */}
                    <div className="lg:col-span-5">
                        <div className="flex flex-wrap items-center gap-3 mb-5">
                            {project.tags.slice(0, 3).map((tag) => (
                                <span key={tag} className="text-[10px] uppercase tracking-[0.18em] font-bold text-gray-500 dark:text-gray-400">
                                    {tag}
                                </span>
                            ))}
                            {project.liveLink && (
                                <span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                                    <Zap size={8} className="fill-accent" />
                                    Live
                                </span>
                            )}
                            {!project.liveLink && project.access && (
                                <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400 border border-gray-200 dark:border-gray-700 px-2 py-0.5 rounded-full">
                                    Private product
                                </span>
                            )}
                        </div>

                        <h3 className="text-2xl md:text-4xl font-bold leading-tight tracking-tight text-black dark:text-white">
                            {project.title}
                        </h3>

                        <p className="text-gray-600 dark:text-gray-400 mt-4 text-base md:text-lg leading-relaxed">
                            {project.description}
                        </p>

                        {project.metadata?.studio && (
                            <p className="mt-5 text-xs uppercase tracking-[0.18em] text-gray-400">
                                Delivered via {project.metadata.studio}
                            </p>
                        )}

                        <span className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-black dark:text-white">
                            Read the case study
                            <span className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 dark:border-white/15 transition-colors duration-300 group-hover:bg-black dark:group-hover:bg-white">
                                <ArrowUpRight className="w-4 h-4 transition-colors duration-300 group-hover:text-white dark:group-hover:text-black" />
                            </span>
                        </span>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};
