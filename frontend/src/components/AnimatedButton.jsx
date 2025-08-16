import { Button } from '@mui/material';
import { motion } from 'framer-motion';

const MotionButton = motion(Button);

const AnimatedButton = ({ 
  children, 
  variant = 'contained',
  whileHover = { scale: 1.05 },
  whileTap = { scale: 0.95 },
  ...props 
}) => {
  return (
    <MotionButton
      variant={variant}
      whileHover={whileHover}
      whileTap={whileTap}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      {...props}
    >
      {children}
    </MotionButton>
  );
};

export default AnimatedButton;