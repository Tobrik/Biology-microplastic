
import React from 'react';
import GlassCard from '../components/GlassCard';
import { useTranslations } from '../hooks/useTranslations';
import { motion } from 'framer-motion';
import { FaFlask } from 'react-icons/fa';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

const youtubeVideoIds = ['24xlYLDnbAY', 'gx8--s0MUks', 'YFReFIetr14'];

const Experiments: React.FC = () => {
    const { t } = useTranslations();

    const experimentsData = [
        { title: t('experiments.exp1_title'), desc: t('experiments.exp1_desc'), img: 'https://picsum.photos/seed/bottle/400/200' },
        { title: t('experiments.exp2_title'), desc: t('experiments.exp2_desc'), img: 'https://picsum.photos/seed/teabag/400/200' },
        { title: t('experiments.exp3_title'), desc: t('experiments.exp3_desc'), img: 'https://picsum.photos/seed/laundry/400/200' },
    ];

    return (
        <motion.div 
            className="space-y-12"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue">
                {t('experiments.title')}
            </motion.h1>

            <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-8">
                {experimentsData.map((exp, index) => (
                    <GlassCard key={index} className="flex flex-col">
                        <img src={exp.img} alt={exp.title} className="rounded-t-lg mb-4 h-40 object-cover" />
                        <div className="flex-grow">
                            <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><FaFlask className="text-brand-purple" /> {exp.title}</h3>
                            <p className="text-gray-700">{exp.desc}</p>
                        </div>
                    </GlassCard>
                ))}
            </motion.div>

            <motion.div variants={itemVariants}>
                <GlassCard>
                    <h2 className="text-2xl font-bold mb-6 text-center">{t('experiments.videos_title')}</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {youtubeVideoIds.map(id => (
                            <div key={id} className="aspect-w-16 aspect-h-9">
                                <iframe 
                                    className="w-full h-full rounded-lg shadow-lg"
                                    src={`https://www.youtube.com/embed/${id}`} 
                                    title="YouTube video player" 
                                    frameBorder="0" 
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                    allowFullScreen
                                ></iframe>
                            </div>
                        ))}
                    </div>
                </GlassCard>
            </motion.div>
        </motion.div>
    );
};

export default Experiments;
