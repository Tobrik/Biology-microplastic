
import React from 'react';
import GlassCard from '../components/GlassCard';
import { useTranslations } from '../hooks/useTranslations';
import { motion } from 'framer-motion';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

const LocalStudy: React.FC = () => {
    const { t } = useTranslations();

    return (
        <motion.div 
            className="space-y-12"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.header variants={itemVariants} className="text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue mb-2">
                    {t('local.title')}
                </h1>
                <p className="text-lg md:text-xl text-gray-600">{t('local.subtitle')}</p>
            </motion.header>
            
            <motion.div variants={itemVariants}>
                <GlassCard>
                    <h2 className="text-2xl font-bold mb-4 text-center">{t('local.map_title')}</h2>
                    <div className="bg-gray-200 rounded-lg p-4 flex justify-center items-center">
                        <img src="https://picsum.photos/seed/almaty/800/400" alt="Map of Almaty" className="rounded-md shadow-lg w-full h-auto object-cover"/>
                    </div>
                    <p className="text-center text-sm text-gray-500 mt-2">A conceptual map showing sample collection points across the city.</p>
                </GlassCard>
            </motion.div>
            
            <motion.div variants={itemVariants}>
                 <GlassCard className="grid md:grid-cols-2 gap-8 items-center">
                     <div>
                        <h2 className="text-2xl font-bold mb-4">{t('local.comparison_title')}</h2>
                        <p className="text-gray-700 leading-relaxed">{t('local.comparison_text')}</p>
                     </div>
                     <div className="flex justify-center">
                         <img src="https://picsum.photos/seed/products/400/300" alt="Local and imported products" className="rounded-lg shadow-md"/>
                     </div>
                 </GlassCard>
            </motion.div>
        </motion.div>
    );
};

export default LocalStudy;
