import { useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const FileUploadContainer = styled(Box)(({ theme, isDragActive }) => ({
  border: `2px dashed ${isDragActive ? theme.palette.primary.main : theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
  padding: theme.spacing(3, 2),
  textAlign: 'center',
  cursor: 'pointer',
  backgroundColor: isDragActive ? 'rgba(187, 134, 252, 0.1)' : 'transparent',
  transition: 'border-color 0.3s, background-color 0.3s',
  minHeight: '200px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
    minHeight: '150px',
  },
}));

const FileUpload = ({ onFileSelect }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      onFileSelect(file);
    }
  };
  
  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      onFileSelect(file);
    }
  };

  return (
    <FileUploadContainer
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      isDragActive={isDragActive}
      onClick={() => document.getElementById(`file-input-${Math.random()}`).click()}
    >
      <input
        type="file"
        id={`file-input-${Math.random()}`}
        style={{ display: 'none' }}
        onChange={handleChange}
      />
      {selectedFile ? (
        <>
          <CheckCircleIcon color="success" sx={{ fontSize: 40, mb: 2 }} />
          <Typography variant="body1">{selectedFile.name}</Typography>
          <Typography variant="caption" color="text.secondary">
            {(selectedFile.size / 1024).toFixed(2)} KB
          </Typography>
        </>
      ) : (
        <>
          <UploadFileIcon color="primary" sx={{ fontSize: 40, mb: 2 }} />
          <Typography variant="h6">Drag & drop a file here</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            or click to select a file
          </Typography>
          <Button variant="outlined" component="span">
            Browse Files
          </Button>
        </>
      )}
    </FileUploadContainer>
  );
};

export default FileUpload; 