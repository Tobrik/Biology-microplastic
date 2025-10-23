
import React, { useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';

interface AnimatedCounterProps {
    from?: number;
    to: number;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ from = 0, to }) => {
    const count = useMotionValue(from);
    const rounded = useTransform(count, (latest) => Math.round(latest));
    const ref = React.useRef(null);
    const inView = useInView(ref, { once: true });

    useEffect(() => {
        if (inView) {
            const controls = animate(count, to, { duration: 2, ease: "easeOut" });
            return controls.stop;
        }
    }, [inView, count, to]);

    return <motion.span ref={ref}>{rounded}</motion.span>;
};

export default AnimatedCounter;
