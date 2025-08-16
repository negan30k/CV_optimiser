import { Card } from '@mui/material';
import { motion } from 'framer-motion';

const MotionCard = motion(Card);

const AnimatedCard = ({ 
  children, 
  whileHover = { y: -4, boxShadow: '0 8px 25px rgba(187, 134, 252, 0.3)' },
  initial = { opacity: 0, y: 20 },
  animate = { opacity: 1, y: 0 },
  transition = { duration: 0.6 },
  ...props 
}) => {
  return (
    <MotionCard
      initial={initial}
      animate={animate}
      whileHover={whileHover}
      transition={transition}
      {...props}
    >
      {children}
    </MotionCard>
  );
};

export default AnimatedCard;