
import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import AnimatedCounter from '../components/AnimatedCounter';
import { useTranslations } from '../hooks/useTranslations';
import { FiUsers, FiTarget, FiHash, FiCalendar } from 'react-icons/fi';
import { FaUserGraduate } from 'react-icons/fa';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

const ProjectOverview: React.FC = () => {
    const { t } = useTranslations();

    const timelineData = [
        { title: t('overview.stage1_title'), desc: t('overview.stage1_desc') },
        { title: t('overview.stage2_title'), desc: t('overview.stage2_desc') },
        { title: t('overview.stage3_title'), desc: t('overview.stage3_desc') },
        { title: t('overview.stage4_title'), desc: t('overview.stage4_desc') },
        { title: t('overview.stage5_title'), desc: t('overview.stage5_desc') },
    ];

    return (
        <motion.div
            className="space-y-12"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.header variants={itemVariants} className="text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue mb-2">
                    {t('header.title')}
                </h1>
                <p className="text-lg md:text-xl text-gray-600">{t('header.subtitle')}</p>
            </motion.header>

            <motion.section variants={itemVariants}>
                <GlassCard>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FiUsers className="text-brand-purple" />{t('overview.team_title')}</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="flex items-center gap-4">
                            <img src={`https://picsum.photos/seed/abzal/100/100`} alt="Abzal" className="rounded-full w-20 h-20 border-4 border-white/50" />
                            <div>
                                <h3 className="font-bold text-lg">{t('overview.abzal')}</h3>
                                <p className="text-gray-700">{t('overview.abzal_role')}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <img src={`https://picsum.photos/seed/diyar/100/100`} alt="Diyar SMM" className="rounded-full w-20 h-20 border-4 border-white/50" />
                            <div>
                                <h3 className="font-bold text-lg">{t('overview.diyar')}</h3>
                                <p className="text-gray-700">{t('overview.diyar_role')}</p>
                            </div>
                        </div>
                    </div>
                </GlassCard>
            </motion.section>
            
            <motion.section variants={itemVariants}>
                <GlassCard>
                     <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FiTarget className="text-brand-blue" />{t('overview.hypothesis_title')}</h2>
                     <p className="text-lg leading-relaxed text-gray-700">{t('overview.hypothesis_text')}</p>
                </GlassCard>
            </motion.section>

            <motion.section variants={itemVariants}>
                <GlassCard className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FiTarget className="text-brand-green" />{t('overview.goals_title')}</h2>
                        <ul className="space-y-2 list-disc list-inside text-gray-700">
                            <li>{t('overview.goal1')}</li>
                            <li>{t('overview.goal2')}</li>
                            <li>{t('overview.goal3')}</li>
                            <li>{t('overview.goal4')}</li>
                            <li>{t('overview.goal5')}</li>
                        </ul>
                    </div>
                    <div className="flex justify-center items-center">
                         <img src={`https://picsum.photos/seed/goals/400/250`} alt="Research Goals" className="rounded-lg shadow-md" />
                    </div>
                </GlassCard>
            </motion.section>

            <motion.section variants={itemVariants}>
                <h2 className="text-3xl font-bold text-center mb-6 flex items-center justify-center gap-2"><FiHash className="text-brand-pink"/>{t('overview.numbers_title')}</h2>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                    {[
                        { value: 5, label: t('overview.water_samples') },
                        { value: 4, label: t('overview.food_samples') },
                        { value: 45, label: t('overview.respondents') },
                        { value: 3, label: t('overview.experiments') },
                        { value: 60, label: t('overview.days_of_work') },
                    ].map(item => (
                        <GlassCard key={item.label} className="p-4">
                            <div className="text-4xl font-bold text-brand-purple"><AnimatedCounter to={item.value} /></div>
                            <div className="text-sm text-gray-600 mt-1">{item.label}</div>
                        </GlassCard>
                    ))}
                </div>
            </motion.section>
            
            <motion.section variants={itemVariants}>
                <h2 className="text-3xl font-bold text-center mb-6 flex items-center justify-center gap-2"><FiCalendar className="text-brand-blue"/>{t('overview.timeline_title')}</h2>
                <div className="relative pl-8 border-l-2 border-brand-purple/50">
                    {timelineData.map((item, index) => (
                         <motion.div key={index} className="mb-8" variants={itemVariants}>
                            <div className="absolute -left-4 top-1 w-8 h-8 bg-brand-purple rounded-full flex items-center justify-center text-white font-bold border-4 border-white/80">{index + 1}</div>
                            <GlassCard className="ml-4">
                                <h3 className="font-bold text-lg text-brand-purple">{item.title}</h3>
                                <p className="text-gray-700">{item.desc}</p>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </motion.section>
        </motion.div>
    );
};

export default ProjectOverview;
