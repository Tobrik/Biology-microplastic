
import React, { ReactNode } from 'react';
import Navbar from './Navbar';
import { useTranslations } from '../hooks/useTranslations';

const Layout: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { t } = useTranslations();
    return (
        <div className="min-h-screen text-gray-800 font-sans">
            <Navbar />
            <main className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                {children}
            </main>
            <footer className="text-center py-8 text-gray-500 text-sm">
                <p>{t('header.subtitle')}</p>
                <p>&copy; {new Date().getFullYear()} Abzal & Diyar SMM. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default Layout;
