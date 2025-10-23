
import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslations } from '../hooks/useTranslations';
import { FiHome, FiBarChart2, FiMapPin, FiCpu, FiBookOpen, FiCheckSquare, FiLink, FiMenu, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { to: '/', labelKey: 'nav.overview', icon: <FiHome /> },
    { to: '/research', labelKey: 'nav.research', icon: <FiBarChart2 /> },
    { to: '/local-study', labelKey: 'nav.local', icon: <FiMapPin /> },
    { to: '/experiments', labelKey: 'nav.experiments', icon: <FiCpu /> },
    { to: '/learning', labelKey: 'nav.learning', icon: <FiBookOpen /> },
    { to: '/conclusion',labelKey: 'nav.conclusion', icon: <FiCheckSquare /> },
    { to: '/sources', labelKey: 'nav.sources', icon: <FiLink /> },
];

const Navbar: React.FC = () => {
    const { language, toggleLanguage, t } = useTranslations();
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const activeLinkStyle = {
        color: '#8B5CF6',
        fontWeight: '600'
    };

    const mobileMenuVariants = {
        closed: { opacity: 0, x: '100%' },
        open: { opacity: 1, x: '0%', transition: { type: 'spring', stiffness: 300, damping: 30 } }
    };

    const NavContent = () => (
        <>
            {navLinks.map((link) => (
                <NavLink
                    key={link.to}
                    to={link.to}
                    style={({ isActive }) => isActive ? activeLinkStyle : {}}
                    className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-brand-purple hover:bg-white/50 transition-colors"
                >
                    {link.icon}
                    <span>{t(link.labelKey)}</span>
                </NavLink>
            ))}
            <button
                onClick={toggleLanguage}
                className="ml-4 px-3 py-2 border-2 border-brand-purple text-brand-purple font-semibold rounded-lg hover:bg-brand-purple hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-purple"
            >
                {language === 'ru' ? 'EN' : 'РУ'}
            </button>
        </>
    );

    return (
        <header className="fixed top-0 left-0 right-0 z-50">
            <nav className="max-w-7xl mx-auto mt-4 px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 bg-white/50 backdrop-blur-lg border border-white/30 rounded-2xl shadow-lg px-6">
                    <div className="flex items-center">
                        <span className="font-bold text-lg text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue">
                           {t('header.title').split(' ')[0]}
                        </span>
                    </div>
                    <div className="hidden md:flex items-center space-x-2">
                        <NavContent />
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-brand-purple">
                            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                        </button>
                    </div>
                </div>
            </nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        variants={mobileMenuVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        className="md:hidden fixed top-24 right-4 w-64 bg-white/70 backdrop-blur-lg border border-white/30 rounded-2xl shadow-lg p-4"
                    >
                        <div className="flex flex-col space-y-2">
                           <NavContent />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
