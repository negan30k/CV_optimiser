import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Paper,
  Chip,
  LinearProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
  Alert,
  Divider
} from '@mui/material';
import {
  ExpandMore,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  Warning,
  Error,
  Lightbulb,
  Analytics,
  Psychology,
  Speed,
  Download
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useLocation, Link } from 'react-router-dom';

const ResultsPage = () => {
  const location = useLocation();
  const [expandedAccordion, setExpandedAccordion] = useState('overview');

  // Mock data for demonstration - replace with actual data from backend
  const mockResults = {
    overallScore: 78,
    matchPercentage: 82,
    keywordMatch: 65,
    atsCompatibility: 89,
    sections: {
      strengths: [
        'Strong technical skills alignment',
        'Relevant work experience',
        'Good keyword density for React and JavaScript',
        'Professional formatting and structure'
      ],
      improvements: [
        'Add more specific achievements with metrics',
        'Include missing keywords: "TypeScript", "AWS"',
        'Expand on leadership experience',
        'Add more industry-specific terminology'
      ],
      missingKeywords: [
        { keyword: 'TypeScript', importance: 'High', occurrences: 0 },
        { keyword: 'AWS', importance: 'High', occurrences: 0 },
        { keyword: 'Agile', importance: 'Medium', occurrences: 1 },
        { keyword: 'Microservices', importance: 'Medium', occurrences: 0 }
      ],
      skillsAnalysis: [
        { skill: 'React', required: true, present: true, strength: 85 },
        { skill: 'JavaScript', required: true, present: true, strength: 90 },
        { skill: 'Node.js', required: true, present: true, strength: 75 },
        { skill: 'TypeScript', required: true, present: false, strength: 0 },
        { skill: 'Python', required: false, present: true, strength: 70 }
      ]
    }
  };

  const results = location.state?.result || mockResults;

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpandedAccordion(isExpanded ? panel : false);
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'error';
  };

  // const getScoreIcon = (score) => {
  //   if (score >= 80) return <TrendingUp />;
  //   if (score >= 60) return <Warning />;
  //   return <TrendingDown />;
  // };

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
              Analysis Results
            </Typography>
            <Typography variant="h6" color="text.secondary">
              AI-powered resume analysis completed
            </Typography>
          </Box>

          {/* Overall Scores */}
          <Grid container spacing={{ xs: 2, sm: 3, md: 2, lg: 3, xl: 2 }} sx={{ mb: { xs: 3, sm: 4, md: 3, lg: 4, xl: 3 } }}>
            {[
              { label: 'Overall Score', value: results.overallScore, icon: <Analytics /> },
              { label: 'Job Match', value: results.matchPercentage, icon: <Psychology /> },
              { label: 'Keyword Score', value: results.keywordMatch, icon: <Speed /> },
              { label: 'ATS Compatible', value: results.atsCompatibility, icon: <CheckCircle /> }
            ].map((metric, index) => (
              <Grid item xs={12} sm={6} md={3} key={metric.label}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card sx={{ textAlign: 'center', height: '100%' }}>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                        <Box sx={{ 
                          p: 1, 
                          borderRadius: '50%', 
                          backgroundColor: `${getScoreColor(metric.value)}.light`,
                          color: `${getScoreColor(metric.value)}.contrastText`,
                          display: 'flex'
                        }}>
                          {metric.icon}
                        </Box>
                      </Box>
                      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
                        {metric.value}%
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {metric.label}
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={metric.value}
                        color={getScoreColor(metric.value)}
                        sx={{ mt: 2, height: 6, borderRadius: 3 }}
                      />
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>

          {/* Detailed Analysis */}
          <Box sx={{ mb: 4 }}>
            <Alert severity="info" sx={{ mb: 3 }}>
              <Typography variant="body2">
                This analysis is generated using placeholder data. The actual backend integration will provide real AI-powered insights.
              </Typography>
            </Alert>

            <Accordion 
              expanded={expandedAccordion === 'overview'} 
              onChange={handleAccordionChange('overview')}
            >
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Analytics color="primary" />
                  Overview & Strengths
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Your resume shows strong alignment with the job requirements. Here are the key strengths identified:
                </Typography>
                <List>
                  {results.sections.strengths.map((strength, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <CheckCircle color="success" />
                      </ListItemIcon>
                      <ListItemText primary={strength} />
                    </ListItem>
                  ))}
                </List>
              </AccordionDetails>
            </Accordion>

            <Accordion 
              expanded={expandedAccordion === 'improvements'} 
              onChange={handleAccordionChange('improvements')}
            >
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Lightbulb color="primary" />
                  Improvement Suggestions
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Here are specific recommendations to enhance your resume for this position:
                </Typography>
                <List>
                  {results.sections.improvements.map((improvement, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <Lightbulb color="warning" />
                      </ListItemIcon>
                      <ListItemText primary={improvement} />
                    </ListItem>
                  ))}
                </List>
              </AccordionDetails>
            </Accordion>

            <Accordion 
              expanded={expandedAccordion === 'keywords'} 
              onChange={handleAccordionChange('keywords')}
            >
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Speed color="primary" />
                  Missing Keywords
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Important keywords from the job description that are missing or underrepresented in your resume:
                </Typography>
                <Grid container spacing={{ xs: 1.5, sm: 2, md: 1.5, lg: 2, xl: 1.5 }}>
                  {results.sections.missingKeywords.map((item, index) => (
                    <Grid item xs={12} sm={6} key={index}>
                      <Paper sx={{ p: { xs: 1.5, sm: 2, md: 1.5, lg: 2, xl: 1.5 } }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                          <Typography variant="subtitle2">{item.keyword}</Typography>
                          <Chip 
                            label={item.importance} 
                            size="small"
                            color={item.importance === 'High' ? 'error' : 'warning'}
                          />
                        </Box>
                        <Typography variant="body2" color="text.secondary">
                          Current occurrences: {item.occurrences}
                        </Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>

            <Accordion 
              expanded={expandedAccordion === 'skills'} 
              onChange={handleAccordionChange('skills')}
            >
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Psychology color="primary" />
                  Skills Analysis
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Breakdown of required skills and how well your resume represents them:
                </Typography>
                <Grid container spacing={{ xs: 1.5, sm: 2, md: 1.5, lg: 2, xl: 1.5 }}>
                  {results.sections.skillsAnalysis.map((skill, index) => (
                    <Grid item xs={12} md={6} key={index}>
                      <Paper sx={{ p: { xs: 1.5, sm: 2, md: 1.5, lg: 2, xl: 1.5 } }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                          <Typography variant="subtitle2">{skill.skill}</Typography>
                          <Box sx={{ display: 'flex', gap: 1 }}>
                            {skill.required && <Chip label="Required" size="small" color="primary" />}
                            {skill.present ? (
                              <CheckCircle color="success" />
                            ) : (
                              <Error color="error" />
                            )}
                          </Box>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={skill.strength}
                          color={skill.present ? 'success' : 'error'}
                          sx={{ height: 6, borderRadius: 3 }}
                        />
                        <Typography variant="caption" color="text.secondary">
                          Strength: {skill.strength}%
                        </Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>
          </Box>

          {/* Action Buttons */}
          <Box sx={{ 
            display: 'flex', 
            gap: { xs: 1.5, sm: 2, md: 1.5, lg: 2, xl: 1.5 }, 
            justifyContent: 'center', 
            flexWrap: 'wrap',
            mt: { xs: 3, sm: 4, md: 3, lg: 4, xl: 3 }
          }}>
            <Button
              variant="contained"
              startIcon={<Download />}
              sx={{
                background: 'linear-gradient(45deg, #bb86fc 30%, #03dac6 90%)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #9c64fb 30%, #02c4b7 90%)',
                }
              }}
            >
              Download Report
            </Button>
            <Button
              component={Link}
              to="/analyze"
              variant="outlined"
            >
              Analyze Another Resume
            </Button>
            <Button
              component={Link}
              to="/"
              variant="text"
            >
              Back to Home
            </Button>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
};

export default ResultsPage;