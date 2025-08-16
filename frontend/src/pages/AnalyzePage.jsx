import { Container, Typography, Box } from '@mui/material';
import { motion } from 'framer-motion';
import AnalysisForm from '../components/AnalysisForm';

const AnalyzePage = () => {
  return (
    <Box sx={{ width: '100%', maxWidth: '100%' }}>
      <Box sx={{ 
        py: { xs: 3, sm: 4, md: 3, lg: 4, xl: 3 }, 
        px: { xs: 1, sm: 2, md: 3, lg: 2, xl: 3 },
        width: '100%'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Box textAlign="center" sx={{ mb: { xs: 3, sm: 4, md: 3, lg: 4, xl: 3 } }}>
            <Typography 
              variant="h3" 
              gutterBottom 
              sx={{ 
                fontWeight: 'bold',
                background: 'linear-gradient(45deg, #bb86fc 30%, #03dac6 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Resume Analysis
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: '600px', mx: 'auto' }}>
              Upload your resume and job description to receive AI-powered insights and optimization recommendations.
            </Typography>
          </Box>
          <AnalysisForm />
        </motion.div>
      </Box>
    </Box>
  );
};

export default AnalyzePage;