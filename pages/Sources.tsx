
import React from 'react';
import GlassCard from '../components/GlassCard';
import { useTranslations } from '../hooks/useTranslations';
import { motion } from 'framer-motion';
import { FiBook, FiGlobe, FiYoutube } from 'react-icons/fi';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

const Sources: React.FC = () => {
    const { t } = useTranslations();

    const literature = [
        "Microplastics in freshwater and terrestrial environments: Evaluating the current understanding to identify the knowledge gaps and future research priorities.",
        "Plastic & Human Health: A Lifecycle Approach to Plastic Pollution.",
        "Exposure to microplastics and nanoplastics in drinking water.",
    ];
    
    const onlineResources = [
        { name: "National Geographic - Microplastics", url: "#" },
        { name: "UN Environment Programme - Plastic Pollution", url: "#" },
        { name: "NOAA - What are microplastics?", url: "#" },
    ];
    
    const videos = [
        { name: "The story of microfibers", url: "https://www.youtube.com/watch?v=24xlYLDnbAY" },
        { name: "There’s a good chance you’re eating plastic", url: "https://www.youtube.com/watch?v=gx8--s0MUks" },
        { name: "Microplastics: What are they and where do they come from?", url: "https://www.youtube.com/watch?v=YFReFIetr14" },
    ];

    return (
        <motion.div 
            className="space-y-12"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue">
                {t('sources.title')}
            </motion.h1>

            <motion.div variants={itemVariants}>
                <GlassCard>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FiBook className="text-brand-purple" />{t('sources.literature_title')}</h2>
                    <ul className="list-decimal list-inside space-y-2 text-gray-700">
                        {literature.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                </GlassCard>
            </motion.div>
            
            <motion.div variants={itemVariants}>
                <GlassCard>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FiGlobe className="text-brand-blue" />{t('sources.online_title')}</h2>
                    <ul className="list-disc list-inside space-y-2">
                        {onlineResources.map((item, index) => (
                            <li key={index}>
                                <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-brand-blue hover:underline">{item.name}</a>
                            </li>
                        ))}
                    </ul>
                </GlassCard>
            </motion.div>

            <motion.div variants={itemVariants}>
                <GlassCard>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FiYoutube className="text-brand-pink" />{t('sources.videos_title')}</h2>
                     <ul className="list-disc list-inside space-y-2">
                        {videos.map((item, index) => (
                            <li key={index}>
                                <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-brand-blue hover:underline">{item.name}</a>
                            </li>
                        ))}
                    </ul>
                </GlassCard>
            </motion.div>
        </motion.div>
    );
};

export default Sources;
