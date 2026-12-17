import { useContext } from 'react';
import { DarkModeContext } from './darkModeContextValue';

export const useDarkMode = () => useContext(DarkModeContext);
