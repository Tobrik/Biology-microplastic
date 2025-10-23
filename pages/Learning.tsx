
import React from 'react';
import GlassCard from '../components/GlassCard';
import { useTranslations } from '../hooks/useTranslations';
import { motion } from 'framer-motion';
import { FiBook, FiAward, FiTool } from 'react-icons/fi';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

const Learning: React.FC = () => {
    const { t } = useTranslations();
    
    const findings = [
        t('learning.finding1'),
        t('learning.finding2'),
        t('learning.finding3'),
    ];

    const abzalSkills = [
        t('learning.abzal_skill1'),
        t('learning.abzal_skill2'),
        t('learning.abzal_skill3'),
        t('learning.abzal_skill4'),
    ];

    const diyarSkills = [
        t('learning.diyar_skill1'),
        t('learning.diyar_skill2'),
        t('learning.diyar_skill3'),
        t('learning.diyar_skill4'),
    ];
    
    const tools = [
        t('learning.tool1'),
        t('learning.tool2'),
        t('learning.tool3'),
        t('learning.tool4'),
        t('learning.tool5'),
        t('learning.tool6'),
    ];

    return (
        <motion.div 
            className="space-y-12"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue">
                {t('learning.title')}
            </motion.h1>

            <motion.div variants={itemVariants}>
                <GlassCard>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FiBook className="text-brand-purple" />{t('learning.methodology_title')}</h2>
                    <p className="text-gray-700 leading-relaxed">{t('learning.methodology_text')}</p>
                </GlassCard>
            </motion.div>

             <motion.div variants={itemVariants}>
                <GlassCard>
                    <h2 className="text-2xl font-bold mb-4">{t('learning.findings_title')}</h2>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                        {findings.map((finding, index) => <li key={index}>{finding}</li>)}
                    </ul>
                </GlassCard>
            </motion.div>

            <motion.div variants={itemVariants}>
                <GlassCard>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FiAward className="text-brand-blue" />{t('learning.skills_title')}</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="font-semibold text-lg mb-2">{t('learning.abzal_skills_title')}</h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-700">
                                {abzalSkills.map((skill, index) => <li key={index}>{skill}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2">{t('learning.diyar_skills_title')}</h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-700">
                                {diyarSkills.map((skill, index) => <li key={index}>{skill}</li>)}
                            </ul>
                        </div>
                    </div>
                </GlassCard>
            </motion.div>
            
            <motion.div variants={itemVariants}>
                <GlassCard>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FiTool className="text-brand-green" />{t('learning.tools_title')}</h2>
                    <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 list-disc list-inside text-gray-700">
                        {tools.map((tool, index) => <li key={index}>{tool}</li>)}
                    </ul>
                </GlassCard>
            </motion.div>
        </motion.div>
    );
};

export default Learning;
