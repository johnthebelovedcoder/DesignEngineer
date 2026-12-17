import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { DarkModeProvider } from './context/DarkModeContext';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import HomePage from './pages/HomePage';
import CaseStudyPage from './pages/CaseStudyPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/project/:id" element={<CaseStudyPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    // reducedMotion="user" makes every Framer Motion animation respect the
    // visitor's prefers-reduced-motion setting.
    <MotionConfig reducedMotion="user">
      <DarkModeProvider>
        <Router basename={import.meta.env.BASE_URL}>
          <AnimatedRoutes />
        </Router>
      </DarkModeProvider>
    </MotionConfig>
  );
}

export default App;
