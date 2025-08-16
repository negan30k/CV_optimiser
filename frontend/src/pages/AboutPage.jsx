import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip
} from '@mui/material';
import {
  Psychology,
  Speed,
  Analytics,
  AutoAwesome,
  CheckCircle,
  TrendingUp,
  Security,
  CloudUpload
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const AboutPage = () => {
  const features = [
    {
      icon: <Psychology color="primary" sx={{ fontSize: 40 }} />,
      title: 'Advanced AI Analysis',
      description: 'Our cutting-edge AI algorithms analyze your resume using natural language processing and machine learning to provide deep insights into content quality, structure, and job compatibility.'
    },
    {
      icon: <Speed color="primary" sx={{ fontSize: 40 }} />,
      title: 'ATS Optimization',
      description: 'Ensure your resume passes through Applicant Tracking Systems with our comprehensive ATS compatibility analysis, keyword optimization, and formatting recommendations.'
    },
    {
      icon: <Analytics color="primary" sx={{ fontSize: 40 }} />,
      title: 'Detailed Analytics',
      description: 'Get comprehensive metrics including match percentage, keyword density analysis, skill gap identification, and improvement priority rankings to maximize your job search success.'
    },
    {
      icon: <AutoAwesome color="primary" sx={{ fontSize: 40 }} />,
      title: 'Smart Recommendations',
      description: 'Receive personalized suggestions for content improvements, keyword additions, section restructuring, and formatting enhancements tailored to your target job.'
    }
  ];

  const benefits = [
    'Increase interview callback rates by up to 40%',
    'Beat ATS filters with optimized keyword placement',
    'Identify and fill critical skill gaps',
    'Get industry-specific optimization suggestions',
    'Track improvement progress over time',
    'Compare performance against multiple job descriptions',
    'Receive formatting and structure recommendations',
    'Access detailed analytics and reporting'
  ];

  const technologies = [
    { name: 'React', category: 'Frontend' },
    { name: 'Material-UI', category: 'UI Framework' },
    { name: 'Python', category: 'Backend' },
    { name: 'FastAPI', category: 'API Framework' },
    { name: 'OpenAI GPT', category: 'AI/ML' },
    { name: 'Natural Language Processing', category: 'AI/ML' },
    { name: 'Machine Learning', category: 'AI/ML' },
    { name: 'PostgreSQL', category: 'Database' }
  ];

  const howItWorks = [
    {
      step: 1,
      title: 'Upload Your Resume',
      description: 'Upload your current resume in PDF format. Our system supports various resume formats and layouts.',
      icon: <CloudUpload />
    },
    {
      step: 2,
      title: 'Provide Job Description',
      description: 'Upload a job description file or paste the text directly. This serves as the benchmark for analysis.',
      icon: <Analytics />
    },
    {
      step: 3,
      title: 'AI Analysis',
      description: 'Our AI analyzes your resume against the job requirements, identifying strengths, gaps, and opportunities.',
      icon: <Psychology />
    },
    {
      step: 4,
      title: 'Get Results',
      description: 'Receive detailed insights, recommendations, and actionable steps to improve your resume effectiveness.',
      icon: <TrendingUp />
    }
  ];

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
          {/* Header */}
          <Box textAlign="center" sx={{ mb: { xs: 4, sm: 5, md: 4, lg: 5, xl: 4 } }}>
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
              About CV Optimizer
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: '800px', mx: 'auto' }}>
              Revolutionizing job applications with AI-powered resume analysis and optimization. 
              Transform your career prospects with data-driven insights and personalized recommendations.
            </Typography>
          </Box>

          {/* Mission Statement */}
          <Paper sx={{ 
            p: { xs: 3, sm: 4, md: 3, lg: 4, xl: 3 }, 
            mb: { xs: 5, sm: 6, md: 5, lg: 6, xl: 5 }, 
            background: 'linear-gradient(135deg, rgba(187, 134, 252, 0.1) 0%, rgba(3, 218, 198, 0.1) 100%)' 
          }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center' }}>
              Our Mission
            </Typography>
            <Typography variant="body1" sx={{ 
              fontSize: { xs: '1rem', sm: '1.1rem', md: '1rem', lg: '1.1rem' }, 
              lineHeight: 1.8, 
              textAlign: 'center' 
            }}>
              We believe that everyone deserves the opportunity to present their best professional self. 
              CV Optimizer democratizes access to professional resume optimization by leveraging cutting-edge 
              artificial intelligence to provide insights that were previously available only to professional 
              resume writers and career coaches.
            </Typography>
          </Paper>

          {/* How It Works */}
          <Box sx={{ mb: { xs: 6, sm: 7, md: 6, lg: 7, xl: 6 } }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center', mb: { xs: 3, sm: 4, md: 3, lg: 4, xl: 3 } }}>
              How It Works
            </Typography>
            <Grid container spacing={{ xs: 3, sm: 4, md: 3, lg: 4, xl: 3 }}>
              {howItWorks.map((step, index) => (
                <Grid item xs={12} md={6} key={step.step}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card sx={{ height: '100%' }}>
                      <CardContent sx={{ p: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <Box
                            sx={{
                              width: 50,
                              height: 50,
                              borderRadius: '50%',
                              backgroundColor: 'primary.main',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              mr: 2
                            }}
                          >
                            {step.icon}
                          </Box>
                          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                            Step {step.step}: {step.title}
                          </Typography>
                        </Box>
                        <Typography variant="body1" color="text.secondary">
                          {step.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Key Features */}
          <Box sx={{ mb: { xs: 6, sm: 7, md: 6, lg: 7, xl: 6 } }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center', mb: { xs: 3, sm: 4, md: 3, lg: 4, xl: 3 } }}>
              Key Features
            </Typography>
            <Grid container spacing={{ xs: 3, sm: 4, md: 3, lg: 4, xl: 3 }}>
              {features.map((feature, index) => (
                <Grid item xs={12} md={6} key={index}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card sx={{ height: '100%' }}>
                      <CardContent sx={{ p: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                          <Box sx={{ mt: 0.5 }}>
                            {feature.icon}
                          </Box>
                          <Box>
                            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                              {feature.title}
                            </Typography>
                            <Typography variant="body1" color="text.secondary">
                              {feature.description}
                            </Typography>
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Benefits */}
          <Box sx={{ mb: 8 }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center', mb: 4 }}>
              What You'll Achieve
            </Typography>
            <Grid container spacing={4}>
              <Grid item xs={12} md={8}>
                <List>
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <ListItem>
                        <ListItemIcon>
                          <CheckCircle color="primary" />
                        </ListItemIcon>
                        <ListItemText 
                          primary={benefit}
                          primaryTypographyProps={{ variant: 'body1' }}
                        />
                      </ListItem>
                    </motion.div>
                  ))}
                </List>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper
                  sx={{
                    p: 3,
                    textAlign: 'center',
                    background: 'linear-gradient(135deg, rgba(187, 134, 252, 0.2) 0%, rgba(3, 218, 198, 0.2) 100%)'
                  }}
                >
                  <Security sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Privacy & Security
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Your resume data is processed securely and never stored permanently. 
                    We prioritize your privacy and data protection.
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Box>

          {/* Technology Stack */}
          <Box sx={{ mb: { xs: 6, sm: 7, md: 6, lg: 7, xl: 6 } }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center', mb: { xs: 3, sm: 4, md: 3, lg: 4, xl: 3 } }}>
              Powered By Modern Technology
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', mb: { xs: 3, sm: 4, md: 3, lg: 4, xl: 3 } }}>
              CV Optimizer is built using cutting-edge technologies to ensure fast, reliable, and accurate analysis.
            </Typography>
            <Grid container spacing={{ xs: 1.5, sm: 2, md: 1.5, lg: 2, xl: 1.5 }}>
              {technologies.map((tech, index) => (
                <Grid item xs={6} sm={4} md={3} key={index}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <Box sx={{ textAlign: 'center' }}>
                      <Chip
                        label={tech.name}
                        variant="outlined"
                        sx={{ mb: 1, fontWeight: 'bold' }}
                      />
                      <Typography variant="caption" display="block" color="text.secondary">
                        {tech.category}
                      </Typography>
                    </Box>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Future Development */}
          <Paper sx={{ 
            p: { xs: 3, sm: 4, md: 3, lg: 4, xl: 3 }, 
            textAlign: 'center' 
          }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
              🚀 Coming Soon
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: { xs: 1.5, sm: 2, md: 1.5, lg: 2, xl: 1.5 } }}>
              We're continuously improving CV Optimizer with new features and capabilities:
            </Typography>
            <Box sx={{ display: 'flex', gap: { xs: 0.5, sm: 1, md: 0.5, lg: 1, xl: 0.5 }, justifyContent: 'center', flexWrap: 'wrap' }}>
              {[
                'LinkedIn Profile Analysis',
                'Cover Letter Generation',
                'Interview Preparation',
                'Salary Insights',
                'Career Path Recommendations'
              ].map((feature, index) => (
                <Chip
                  key={index}
                  label={feature}
                  color="primary"
                  variant="outlined"
                  sx={{ m: 0.5 }}
                />
              ))}
            </Box>
          </Paper>
        </motion.div>
      </Box>
    </Box>
  );
};

export default AboutPage;