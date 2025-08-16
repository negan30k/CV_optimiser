# CV Optimizer Frontend

A modern, professional React-based frontend application for AI-powered resume analysis and optimization.

## Features

- **Modern UI/UX Design**: Built with Material-UI and custom theming
- **Responsive Design**: Works seamlessly across desktop, tablet, and mobile devices
- **Multi-step Analysis Form**: Intuitive stepper interface for resume and job description input
- **File Upload**: Drag-and-drop file upload with validation
- **Interactive Results**: Comprehensive analysis results with detailed insights
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **Form Validation**: React Hook Form with Yup validation
- **Routing**: React Router for navigation between pages

## Tech Stack

- **React 19** - UI Framework
- **Material-UI (MUI)** - Component Library
- **Framer Motion** - Animations
- **React Router DOM** - Routing
- **React Hook Form** - Form Management
- **Yup** - Form Validation
- **Vite** - Build Tool

## Pages

1. **Home Page** (`/`) - Landing page with features and call-to-actions
2. **Analyze Page** (`/analyze`) - Resume analysis form
3. **Results Page** (`/results`) - Analysis results and insights
4. **About Page** (`/about`) - Information about the platform

## Components

- `Layout` - Main application layout with navigation
- `AnalysisForm` - Multi-step form for resume analysis
- `FileUpload` - Drag-and-drop file upload component
- `LoadingSpinner` - Animated loading indicator
- `AnimatedButton` - Button with hover animations
- `AnimatedCard` - Card with entrance animations

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Development

The application is structured as follows:

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── theme/              # Material-UI theme configuration
├── api/                # API integration (currently mock)
└── assets/             # Static assets
```

## Backend Integration

Currently, the frontend uses mock API responses for demonstration. The `src/api/analysisAPI.js` file contains placeholder implementations that will be replaced with actual backend integration.

### Expected API Structure

```javascript
// POST /api/analysis
const response = {
  id: string,
  status: 'completed' | 'processing' | 'failed',
  overallScore: number,
  matchPercentage: number,
  keywordMatch: number,
  atsCompatibility: number,
  sections: {
    strengths: string[],
    improvements: string[],
    missingKeywords: Array<{
      keyword: string,
      importance: 'High' | 'Medium' | 'Low',
      occurrences: number
    }>,
    skillsAnalysis: Array<{
      skill: string,
      required: boolean,
      present: boolean,
      strength: number
    }>
  }
}
```

## Customization

### Theme

The application theme can be customized in `src/theme/theme.js`. It includes:

- Dark mode color palette
- Custom typography with Inter font
- Component style overrides
- Responsive breakpoints

### Colors

- Primary: `#bb86fc` (Purple)
- Secondary: `#03dac6` (Teal)
- Background: Dark gradient theme
- Success: `#4caf50`
- Warning: `#ff9800`
- Error: `#f44336`

## Performance

- Code splitting ready (warnings about chunk size can be addressed with dynamic imports)
- Optimized bundle size
- Lazy loading for images and components
- Efficient re-renders with React best practices

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- Real-time analysis progress
- Dark/light mode toggle
- Resume template suggestions
- LinkedIn profile integration
- Advanced analytics dashboard
- Multiple file format support

## Contributing

1. Follow the existing code style and structure
2. Use TypeScript for new components (migration in progress)
3. Ensure responsive design for all new features
4. Add appropriate animations and loading states
5. Update this README for significant changes
