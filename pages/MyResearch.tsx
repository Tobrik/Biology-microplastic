
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, Sector } from 'recharts';
import GlassCard from '../components/GlassCard';
import { useTranslations } from '../hooks/useTranslations';
import { motion } from 'framer-motion';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

const MyResearch: React.FC = () => {
    const { t } = useTranslations();

    const waterData = [
        { name: t('research.location_school'), particles: 12 },
        { name: t('research.location_home'), particles: 8 },
        { name: t('research.location_bottled_a'), particles: 3 },
        { name: t('research.location_bottled_b'), particles: 5 },
        { name: t('research.location_koktobe'), particles: 2 },
    ];
    
    const foodData = [
        { product: t('research.local_fish'), count: 15 },
        { product: t('research.imported_fish'), count: 22 },
        { product: t('research.honey'), count: 7 },
        { product: t('research.salt'), count: 18 },
    ];

    const surveyData = [
        { name: t('research.know_about_microplastic'), value: 23 },
        { name: t('research.concerned_about_problem'), value: 65 },
        { name: t('research.use_plastic_daily'), value: 78 },
    ];
    
    const PIE_COLORS = ['#8B5CF6', '#3B82F6', '#EC4899'];

    return (
        <motion.div 
            className="space-y-12"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue">
                {t('research.title')}
            </motion.h1>

            <motion.div variants={itemVariants}>
                <GlassCard>
                    <h2 className="text-2xl font-bold mb-1">{t('research.water_analysis_title')}</h2>
                    <p className="text-gray-600 mb-6">{t('research.water_analysis_subtitle')}</p>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={waterData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.1)" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip cursor={{fill: 'rgba(139, 92, 246, 0.1)'}} contentStyle={{ backgroundColor: 'rgba(255,255,255,0.8)', border: 'none', borderRadius: '10px' }} />
                                <Legend />
                                <Bar dataKey="particles" name={t('research.particles')} fill="#8B5CF6" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>
            </motion.div>

            <motion.div className="grid md:grid-cols-2 gap-12" variants={itemVariants}>
                <GlassCard>
                    <h2 className="text-2xl font-bold mb-1">{t('research.food_analysis_title')}</h2>
                    <p className="text-gray-600 mb-6">{t('research.food_analysis_subtitle')}</p>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="border-b-2 border-brand-purple/50">
                                <tr>
                                    <th className="p-2">{t('research.product')}</th>
                                    <th className="p-2 text-right">{t('research.particle_count')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {foodData.map((item, index) => (
                                    <tr key={index} className="border-b border-purple-200/50">
                                        <td className="p-2">{item.product}</td>
                                        <td className="p-2 text-right font-semibold">{item.count}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </GlassCard>

                <GlassCard>
                    <h2 className="text-2xl font-bold mb-1">{t('research.survey_title')}</h2>
                    <p className="text-gray-600 mb-6">{t('research.survey_subtitle')}</p>
                    <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie data={surveyData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={(entry) => `${entry.name}: ${entry.value}%`}>
                                    {surveyData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: 'rgba(255,255,255,0.8)', border: 'none', borderRadius: '10px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>
            </motion.div>
        </motion.div>
    );
};

export default MyResearch;
