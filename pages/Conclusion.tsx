
import React from 'react';
import GlassCard from '../components/GlassCard';
import { useTranslations } from '../hooks/useTranslations';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiHelpCircle, FiThumbsUp, FiArrowRightCircle } from 'react-icons/fi';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

const Conclusion: React.FC = () => {
    const { t } = useTranslations();
    
    const recommendations = [
        t('conclusion.rec1'),
        t('conclusion.rec2'),
        t('conclusion.rec3'),
        t('conclusion.rec4'),
    ];

    return (
        <motion.div 
            className="space-y-12"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue">
                {t('conclusion.title')}
            </motion.h1>

            <motion.div variants={itemVariants}>
                <GlassCard>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FiCheckCircle className="text-brand-purple" />{t('conclusion.summary_title')}</h2>
                    <p className="text-gray-700 leading-relaxed">{t('conclusion.summary_text')}</p>
                </GlassCard>
            </motion.div>

             <motion.div variants={itemVariants}>
                <GlassCard>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FiHelpCircle className="text-brand-blue" />{t('conclusion.hypothesis_revisited_title')}</h2>
                    <p className="text-gray-700 leading-relaxed">{t('conclusion.hypothesis_revisited_text')}</p>
                </GlassCard>
            </motion.div>

            <motion.div variants={itemVariants}>
                <GlassCard>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FiThumbsUp className="text-brand-green" />{t('conclusion.recommendations_title')}</h2>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                        {recommendations.map((rec, index) => <li key={index}>{rec}</li>)}
                    </ul>
                </GlassCard>
            </motion.div>
            
            <motion.div variants={itemVariants}>
                <GlassCard>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FiArrowRightCircle className="text-brand-pink" />{t('conclusion.future_research_title')}</h2>
                    <p className="text-gray-700 leading-relaxed">{t('conclusion.future_research_text')}</p>
                </GlassCard>
            </motion.div>
        </motion.div>
    );
};

export default Conclusion;
