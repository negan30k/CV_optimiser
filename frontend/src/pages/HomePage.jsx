import { 
  Typography, 
  Box, 
  Button, 
  Container, 
  Grid, 
  Card, 
  CardContent
} from '@mui/material';
import { 
  TrendingUp, 
  Speed, 
  Psychology, 
  CheckCircle,
  Analytics,
  AutoAwesome
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const features = [
    {
      icon: <Psychology color="primary" sx={{ fontSize: 40 }} />,
      title: 'AI-Powered Analysis',
      description: 'Advanced AI algorithms analyze your resume against job requirements for maximum compatibility.'
    },
    {
      icon: <Speed color="primary" sx={{ fontSize: 40 }} />,
      title: 'ATS Optimization',
      description: 'Ensure your resume passes through Applicant Tracking Systems with optimized keywords and formatting.'
    },
    {
      icon: <Analytics color="primary" sx={{ fontSize: 40 }} />,
      title: 'Detailed Insights',
      description: 'Get comprehensive reports on skill gaps, keyword density, and improvement recommendations.'
    },
    {
      icon: <AutoAwesome color="primary" sx={{ fontSize: 40 }} />,
      title: 'Smart Suggestions',
      description: 'Receive tailored suggestions to enhance your resume for specific job opportunities.'
    }
  ];

  const benefits = [
    'Increase interview callbacks by up to 40%',
    'Beat ATS filters with optimized keywords',
    'Get personalized improvement suggestions',
    'Analyze multiple job descriptions simultaneously',
    'Track your resume performance over time'
  ];

  return (
    <Box sx={{ width: '100%', maxWidth: '100%' }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, rgba(187, 134, 252, 0.1) 0%, rgba(3, 218, 198, 0.1) 100%)',
          py: { xs: 4, sm: 6, md: 8, lg: 6, xl: 4 },
          px: { xs: 1, sm: 2, md: 3, lg: 2, xl: 3 },
          width: '100%'
        }}
      >
        <Box sx={{ maxWidth: '100%', mx: 'auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Box textAlign="center" sx={{ position: 'relative', zIndex: 2 }}>
              <Typography 
                variant="h1" 
                gutterBottom
                sx={{
                  fontWeight: 'bold',
                  background: 'linear-gradient(45deg, #bb86fc 30%, #03dac6 90%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: { xs: 2, sm: 3, md: 2, lg: 2 },
                  fontSize: { xs: '2.5rem', sm: '3rem', md: '3.5rem', lg: '3rem', xl: '3.5rem' }
                }}
              >
                Supercharge Your Resume with AI
              </Typography>
              <Typography 
                variant="h5" 
                color="text.secondary" 
                sx={{ 
                  mb: { xs: 2, sm: 3, md: 2, lg: 2 }, 
                  maxWidth: { xs: '100%', sm: '600px', md: '700px', lg: '600px', xl: '700px' }, 
                  mx: 'auto', 
                  lineHeight: 1.6,
                  fontSize: { xs: '1.1rem', sm: '1.25rem', md: '1.1rem', lg: '1.25rem' }
                }}
              >
                Get AI-powered resume analysis, beat ATS systems, and land more interviews. 
                Transform your career with data-driven insights.
              </Typography>
              <Box sx={{ 
                display: 'flex', 
                gap: { xs: 2, sm: 3 }, 
                justifyContent: 'center', 
                flexWrap: 'wrap' 
              }}>
                <Button
                  component={Link}
                  to="/analyze"
                  variant="contained"
                  size="large"
                  sx={{
                    px: { xs: 3, sm: 4, md: 3, lg: 4 },
                    py: { xs: 1.5, sm: 2, md: 1.5, lg: 2 },
                    fontSize: { xs: '1rem', sm: '1.1rem', md: '1rem', lg: '1.1rem' },
                    borderRadius: 3,
                    background: 'linear-gradient(45deg, #bb86fc 30%, #03dac6 90%)',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #9c64fb 30%, #02c4b7 90%)',
                    }
                  }}
                >
                  Analyze Resume Now
                </Button>
                <Button
                  component={Link}
                  to="/about"
                  variant="outlined"
                  size="large"
                  sx={{ 
                    px: { xs: 3, sm: 4, md: 3, lg: 4 }, 
                    py: { xs: 1.5, sm: 2, md: 1.5, lg: 2 }, 
                    fontSize: { xs: '1rem', sm: '1.1rem', md: '1rem', lg: '1.1rem' }, 
                    borderRadius: 3 
                  }}
                >
                  Learn More
                </Button>
              </Box>
            </Box>
          </motion.div>
        </Box>
      </Box>

      {/* Features Section */}
      <Box sx={{ 
        py: { xs: 4, sm: 6, md: 4, lg: 6, xl: 4 }, 
        px: { xs: 1, sm: 2, md: 3, lg: 2, xl: 3 },
        width: '100%'
      }}>
        <Box sx={{ maxWidth: '100%', mx: 'auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Typography 
              variant="h3" 
              align="center" 
              gutterBottom 
              sx={{ 
                mb: { xs: 3, sm: 4, md: 3, lg: 4, xl: 3 }, 
                fontWeight: 'bold',
                fontSize: { xs: '1.75rem', sm: '2rem', md: '2.25rem', lg: '2rem', xl: '2.25rem' }
              }}
            >
              Why Choose CV Optimizer?
            </Typography>
            <Grid container spacing={4} alignItems="stretch" justifyContent="center" sx={{ width: '100%', maxWidth: '900px', mx: 'auto' }}>
              {features.map((feature, index) => (
                <Grid item xs={12} md={6} key={index} sx={{ display: 'flex' }}>
                  <Card 
                    sx={{ 
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      height: '100%',
                      minHeight: { md: 220, lg: 240 },
                      transition: 'transform 0.2s, box-shadow 0.2s',
                      '&:hover': { 
                        transform: 'translateY(-4px)',
                        boxShadow: (theme) => theme.shadows[8]
                      }
                    }}
                  >
                    <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 2, lg: 2.5, xl: 2 }, height: '100%' }}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                        <Box sx={{ mt: 0.5 }}>
                          {feature.icon}
                        </Box>
                        <Box>
                          <Typography 
                            variant="h6" 
                            gutterBottom 
                            sx={{ 
                              fontWeight: 'bold',
                              fontSize: { xs: '1.1rem', sm: '1.25rem', md: '1.1rem', lg: '1.25rem' }
                            }}
                          >
                            {feature.title}
                          </Typography>
                          <Typography 
                            variant="body1" 
                            color="text.secondary"
                            sx={{ fontSize: { xs: '0.9rem', sm: '1rem', md: '0.9rem', lg: '1rem' } }}
                          >
                            {feature.description}
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        </Box>
      </Box>

      {/* Benefits Section */}
      <Box sx={{ 
        backgroundColor: 'background.paper', 
        py: { xs: 4, sm: 6, md: 4, lg: 6, xl: 4 },
        px: { xs: 1, sm: 2, md: 3, lg: 2, xl: 3 },
        width: '100%'
      }}>
        <Box sx={{ maxWidth: '100%', mx: 'auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Grid container spacing={{ xs: 2, sm: 3, md: 3, lg: 4, xl: 3 }} alignItems="center" sx={{ width: '100%' }}>
              <Grid item xs={12} lg={6}>
                <Typography 
                  variant="h3" 
                  gutterBottom 
                  sx={{ 
                    fontWeight: 'bold',
                    fontSize: { xs: '1.75rem', sm: '2rem', md: '2.25rem', lg: '2rem', xl: '2.25rem' }
                  }}
                >
                  Transform Your Job Search
                </Typography>
                <Typography 
                  variant="body1" 
                  color="text.secondary" 
                  sx={{ 
                    mb: { xs: 2, sm: 3, md: 2, lg: 3, xl: 2 }, 
                    fontSize: { xs: '1rem', sm: '1.1rem', md: '1rem', lg: '1.1rem' }
                  }}
                >
                  Our AI-powered platform helps job seekers optimize their resumes for maximum impact. 
                  Join thousands who have improved their job search success rate.
                </Typography>
                <Box>
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: { xs: 1, sm: 1.5, md: 1, lg: 1.5, xl: 1 } }}>
                        <CheckCircle color="primary" sx={{ mr: 2, fontSize: { xs: '1.25rem', sm: '1.5rem' } }} />
                        <Typography 
                          variant="body1"
                          sx={{ fontSize: { xs: '0.9rem', sm: '1rem', md: '0.9rem', lg: '1rem' } }}
                        >
                          {benefit}
                        </Typography>
                      </Box>
                    </motion.div>
                  ))}
                </Box>
              </Grid>
              <Grid item xs={12} lg={6}>
                <Box
                  sx={{
                    background: 'linear-gradient(135deg, rgba(187, 134, 252, 0.2) 0%, rgba(3, 218, 198, 0.2) 100%)',
                    borderRadius: 4,
                    p: { xs: 2, sm: 2.5, md: 2, lg: 2.5, xl: 2 },
                    textAlign: 'center'
                  }}
                >
                  <TrendingUp sx={{ 
                    fontSize: { xs: 50, sm: 60, md: 70, lg: 60, xl: 70 }, 
                    color: 'primary.main', 
                    mb: 2 
                  }} />
                  <Typography 
                    variant="h4" 
                    gutterBottom 
                    sx={{ 
                      fontWeight: 'bold',
                      fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem', lg: '1.5rem', xl: '1.75rem' }
                    }}
                  >
                    40% More Interviews
                  </Typography>
                  <Typography 
                    variant="body1" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.9rem', sm: '1rem', md: '0.9rem', lg: '1rem' } }}
                  >
                    Our users report significant improvements in interview callback rates 
                    after optimizing their resumes with our AI-powered analysis.
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </motion.div>
        </Box>
      </Box>

      {/* CTA Section */}
      <Box sx={{ 
        py: { xs: 4, sm: 6, md: 4, lg: 6, xl: 4 }, 
        px: { xs: 1, sm: 2, md: 3, lg: 2, xl: 3 },
        width: '100%'
      }}>
        <Box sx={{ maxWidth: '100%', mx: 'auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Box
              sx={{
                textAlign: 'center',
                background: 'linear-gradient(135deg, rgba(187, 134, 252, 0.1) 0%, rgba(3, 218, 198, 0.1) 100%)',
                borderRadius: 4,
                p: { xs: 3, sm: 4, md: 3, lg: 4, xl: 3 }
              }}
            >
              <Typography 
                variant="h4" 
                gutterBottom 
                sx={{ 
                  fontWeight: 'bold',
                  fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem', lg: '1.75rem', xl: '2rem' }
                }}
              >
                Ready to Optimize Your Resume?
              </Typography>
              <Typography 
                variant="body1" 
                color="text.secondary" 
                sx={{ 
                  mb: { xs: 2, sm: 3, md: 2, lg: 3, xl: 2 }, 
                  fontSize: { xs: '1rem', sm: '1.1rem', md: '1rem', lg: '1.1rem' }
                }}
              >
                Start your journey to landing more interviews today. Upload your resume and see the difference AI can make.
              </Typography>
              <Button
                component={Link}
                to="/analyze"
                variant="contained"
                size="large"
                sx={{
                  px: { xs: 3, sm: 4, md: 3, lg: 4, xl: 3 },
                  py: { xs: 1.5, sm: 2, md: 1.5, lg: 2, xl: 1.5 },
                  fontSize: { xs: '1rem', sm: '1.1rem', md: '1rem', lg: '1.1rem', xl: '1.2rem' },
                  borderRadius: 3,
                  background: 'linear-gradient(45deg, #bb86fc 30%, #03dac6 90%)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #9c64fb 30%, #02c4b7 90%)',
                  }
                }}
              >
                Get Started Free
              </Button>
            </Box>
          </motion.div>
        </Box>
      </Box>
    </Box>
  );
};

export default HomePage; 