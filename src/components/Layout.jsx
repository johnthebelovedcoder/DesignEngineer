import React from 'react';

export const Container = ({ children, className }) => {
    return (
        // w-full matters when the parent Section is a flex container: without it
        // the Container sizes to its content and mx-auto centres it, pulling the
        // column out of alignment with every other section. It is a no-op in the
        // normal block flow.
        <div className={`w-full max-w-7xl mx-auto px-6 sm:px-12 ${className || ""}`}>
            {children}
        </div>
    );
};

export const Section = ({ children, className, id }) => {
    return (
        <section id={id} className={`py-20 md:py-32 ${className || ""}`}>
            {children}
        </section>
    );
};
