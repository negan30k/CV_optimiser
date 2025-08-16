import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import AssuredWorkloadIcon from '@mui/icons-material/AssuredWorkload';

const Header = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <AssuredWorkloadIcon sx={{ mr: 2 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          CV Optimizer
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Header; 