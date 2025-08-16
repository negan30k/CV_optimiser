// import axios from 'axios'; // Will be used when implementing real backend

// Mock API for demonstration purposes
// This will be replaced with actual backend integration
export const analyze = async (resumeFile, jobDescription) => {
  console.log('--- Starting Mock AI Analysis ---');
  console.log('Resume File:', resumeFile);
  console.log('Job Description:', jobDescription);

  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  // Check if inputs are provided
  if (!resumeFile || !jobDescription) {
    throw new Error('Both resume file and job description are required');
  }
  
  // Simulate different response scenarios
  const scenarios = [
    {
      overallScore: 85,
      matchPercentage: 88,
      keywordMatch: 82,
      atsCompatibility: 92,
      status: 'excellent'
    },
    {
      overallScore: 72,
      matchPercentage: 75,
      keywordMatch: 68,
      atsCompatibility: 85,
      status: 'good'
    },
    {
      overallScore: 58,
      matchPercentage: 62,
      keywordMatch: 45,
      atsCompatibility: 71,
      status: 'needs_improvement'
    }
  ];
  
  const randomScenario = scenarios[Math.floor(Math.random() * scenarios.length)];
  
  console.log('--- Mock AI Analysis Complete ---');
  
  // Mock comprehensive response
  return {
    id: Math.random().toString(36).substr(2, 9),
    status: 'completed',
    ...randomScenario,
    sections: {
      strengths: [
        'Strong technical skills alignment with job requirements',
        'Relevant work experience in similar roles',
        'Good keyword density for primary skills',
        'Professional formatting and clear structure',
        'Quantifiable achievements in previous positions'
      ],
      improvements: [
        'Add more specific achievements with measurable results',
        'Include missing keywords from job description',
        'Expand on leadership and teamwork experiences',
        'Add more industry-specific terminology',
        'Improve skills section organization'
      ],
      missingKeywords: [
        { keyword: 'Python', importance: 'High', occurrences: 0, category: 'Technical' },
        { keyword: 'Machine Learning', importance: 'High', occurrences: 0, category: 'Technical' },
        { keyword: 'Agile', importance: 'Medium', occurrences: 1, category: 'Methodology' },
        { keyword: 'Leadership', importance: 'Medium', occurrences: 0, category: 'Soft Skills' },
        { keyword: 'Project Management', importance: 'Low', occurrences: 2, category: 'Management' }
      ],
      skillsAnalysis: [
        { skill: 'JavaScript', required: true, present: true, strength: 90, category: 'Programming' },
        { skill: 'React', required: true, present: true, strength: 85, category: 'Frontend' },
        { skill: 'Node.js', required: true, present: true, strength: 78, category: 'Backend' },
        { skill: 'Python', required: true, present: false, strength: 0, category: 'Programming' },
        { skill: 'AWS', required: false, present: true, strength: 65, category: 'Cloud' },
        { skill: 'Docker', required: false, present: false, strength: 0, category: 'DevOps' }
      ],
      recommendations: [
        {
          priority: 'High',
          category: 'Keywords',
          action: 'Add "Python" and "Machine Learning" to skills section',
          impact: 'Will improve job match score by 15-20 points'
        },
        {
          priority: 'High',
          category: 'Content',
          action: 'Quantify achievements with specific metrics and percentages',
          impact: 'Makes resume more compelling and ATS-friendly'
        },
        {
          priority: 'Medium',
          category: 'Structure',
          action: 'Reorganize skills section by relevance to job',
          impact: 'Improves readability and keyword scanning'
        },
        {
          priority: 'Low',
          category: 'Formatting',
          action: 'Use bullet points consistently throughout',
          impact: 'Enhances ATS parsing accuracy'
        }
      ]
    },
    metadata: {
      resumeFileName: resumeFile.name,
      resumeSize: resumeFile.size,
      jobDescriptionLength: typeof jobDescription === 'string' ? jobDescription.length : 'File uploaded',
      processingTime: '2.8 seconds',
      aiModel: 'GPT-4 Advanced Analysis',
      timestamp: new Date().toISOString()
    }
  };
};

// Example of what the real implementation might look like:
/*
export const startAnalysis = async (resumeFile, jobDescriptionFile, jobDescriptionText) => {
  const formData = new FormData();
  formData.append('resume', resumeFile);
  
  if (jobDescriptionFile) {
    formData.append('job_description_file', jobDescriptionFile);
  } else {
    formData.append('job_description_text', jobDescriptionText);
  }

  const response = await axios.post('/api/analysis/start', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};
*/ 