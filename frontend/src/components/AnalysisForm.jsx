import { useState } from 'react';
import { 
  Box, 
  Button, 
  Grid, 
  Paper, 
  Typography, 
  ToggleButtonGroup, 
  ToggleButton, 
  TextField,
  Alert,
  Stepper,
  Step,
  StepLabel,
  CircularProgress,
  Chip
} from '@mui/material';
import { 
  CloudUpload, 
  Description, 
  Psychology,
  CheckCircle
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import FileUpload from './FileUpload';
import { analyze } from '../api/analysisAPI';

const schema = yup.object({
  jobDescriptionText: yup.string().when('jdInputMode', {
    is: 'text',
    then: (schema) => schema.required('Job description is required').min(50, 'Job description must be at least 50 characters'),
    otherwise: (schema) => schema.notRequired()
  })
});

const steps = ['Upload Resume', 'Job Description', 'Analysis'];

const AnalysisForm = () => {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDescriptionFile, setJobDescriptionFile] = useState(null);
  const [jdInputMode, setJdInputMode] = useState('file');
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { control, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      jobDescriptionText: ''
    }
  });

  const jobDescriptionText = watch('jobDescriptionText');

  const handleAnalysis = async (data) => {
    setLoading(true);
    setError('');
    
    try {
      const result = await analyze(
        resumeFile, 
        jdInputMode === 'file' ? jobDescriptionFile : data.jobDescriptionText
      );
      console.log('Analysis result:', result);
      navigate('/results', { state: { result } });
    } catch (error) {
      console.error('Analysis failed:', error);
      setError('Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const isStepComplete = (step) => {
    switch (step) {
      case 0:
        return resumeFile !== null;
      case 1:
        return jdInputMode === 'file' ? jobDescriptionFile !== null : jobDescriptionText.trim().length >= 50;
      case 2:
        return false;
      default:
        return false;
    }
  };

  // const canProceedToAnalysis = isStepComplete(0) && isStepComplete(1);

  return (
    <Paper elevation={3} sx={{ p: { xs: 2, sm: 3, md: 4, lg: 5 } }}>
      {/* Progress Stepper */}
      <Box sx={{ mb: { xs: 3, md: 4 } }}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label, index) => (
            <Step key={label} completed={isStepComplete(index)}>
              <StepLabel
                StepIconComponent={({ active, completed }) => {
                  const icons = [CloudUpload, Description, Psychology];
                  const Icon = icons[index];
                  return (
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: completed ? 'primary.main' : active ? 'primary.light' : 'grey.300',
                        color: completed || active ? 'white' : 'grey.600',
                      }}
                    >
                      {completed ? <CheckCircle /> : <Icon />}
                    </Box>
                  );
                }}
              >
                {label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeStep === 0 && (
            <Box>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CloudUpload color="primary" />
                Upload Your Resume
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Upload your current resume in PDF format. This will be analyzed against the job description.
              </Typography>
              <FileUpload onFileSelect={setResumeFile} />
              {resumeFile && (
                <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Chip 
                    icon={<CheckCircle />} 
                    label={`${resumeFile.name} uploaded successfully`}
                    color="success"
                    variant="outlined"
                  />
                </Box>
              )}
            </Box>
          )}

          {activeStep === 1 && (
            <Box>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Description color="primary" />
                Provide Job Description
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Upload a job description file or paste the text directly. This will be used to analyze your resume compatibility.
              </Typography>
              
              <ToggleButtonGroup
                value={jdInputMode}
                exclusive
                onChange={(e, newMode) => newMode && setJdInputMode(newMode)}
                aria-label="job description input mode"
                fullWidth
                sx={{ mb: 3 }}
              >
                <ToggleButton value="file" aria-label="file upload">
                  <CloudUpload sx={{ mr: 1 }} />
                  Upload File
                </ToggleButton>
                <ToggleButton value="text" aria-label="paste text">
                  <Description sx={{ mr: 1 }} />
                  Paste Text
                </ToggleButton>
              </ToggleButtonGroup>
              
              {jdInputMode === 'file' ? (
                <Box>
                  <FileUpload onFileSelect={setJobDescriptionFile} />
                  {jobDescriptionFile && (
                    <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip 
                        icon={<CheckCircle />} 
                        label={`${jobDescriptionFile.name} uploaded successfully`}
                        color="success"
                        variant="outlined"
                      />
                    </Box>
                  )}
                </Box>
              ) : (
                <Controller
                  name="jobDescriptionText"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      multiline
                      rows={8}
                      fullWidth
                      variant="outlined"
                      placeholder="Paste the job description here... (minimum 50 characters)"
                      error={!!errors.jobDescriptionText}
                      helperText={errors.jobDescriptionText?.message || `${field.value.length}/50 characters minimum`}
                    />
                  )}
                />
              )}
            </Box>
          )}

          {activeStep === 2 && (
            <Box textAlign="center">
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                <Psychology color="primary" />
                AI Analysis Ready
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Your resume and job description are ready for AI-powered analysis. 
                Click the button below to start the analysis process.
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexDirection: 'column', alignItems: 'center' }}>
                {error && (
                  <Alert severity="error" sx={{ mb: 2, maxWidth: 400 }}>
                    {error}
                  </Alert>
                )}
                
                <Button
                  variant="contained"
                  size="large"
                  onClick={handleSubmit(handleAnalysis)}
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={20} /> : <Psychology />}
                  sx={{
                    px: 6,
                    py: 2,
                    fontSize: '1.1rem',
                    borderRadius: 3,
                    background: 'linear-gradient(45deg, #bb86fc 30%, #03dac6 90%)',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #9c64fb 30%, #02c4b7 90%)',
                    }
                  }}
                >
                  {loading ? 'Analyzing...' : 'Start AI Analysis'}
                </Button>
              </Box>
            </Box>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: { xs: 3, md: 4 }, gap: 2, flexWrap: 'wrap' }}>
        <Button
          onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
          disabled={activeStep === 0}
          variant="outlined"
        >
          Back
        </Button>
        <Button
          onClick={() => setActiveStep(Math.min(2, activeStep + 1))}
          disabled={activeStep === 2 || !isStepComplete(activeStep)}
          variant="contained"
        >
          {activeStep === 2 ? 'Analyze' : 'Next'}
        </Button>
      </Box>
    </Paper>
  );
};

export default AnalysisForm; 