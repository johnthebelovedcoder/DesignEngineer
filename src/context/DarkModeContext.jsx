import { useEffect, useState } from 'react';
import { DarkModeContext } from './darkModeContextValue';

export const DarkModeProvider = ({ children }) => {
    // Light is the default presentation. Dark is opt-in and remembered per visitor.
    const [dark, setDark] = useState(() => {
        const stored = localStorage.getItem('darkMode');
        return stored === 'true';
    });

    useEffect(() => {
        document.documentElement.classList.toggle('dark', dark);
        localStorage.setItem('darkMode', dark);
    }, [dark]);

    const toggle = () => setDark((prev) => !prev);

    return (
        <DarkModeContext.Provider value={{ dark, toggle }}>
            {children}
        </DarkModeContext.Provider>
    );
};
