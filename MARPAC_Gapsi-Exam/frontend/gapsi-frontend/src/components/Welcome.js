// src/components/Welcome.js
import React, { useEffect, useState } from 'react';
import { Box, Typography, Button, CircularProgress } from '@mui/material';
import { useHistory } from 'react-router-dom';
import logo from '../assets/logo.png';
import axios from 'axios';

function Welcome() {
  const [message, setMessage] = useState('');
  const [version, setVersion] = useState('');
  const [loading, setLoading] = useState(true);
  const history = useHistory();

  useEffect(() => {
    async function fetchData() {
      try {
        const [welcomeRes, versionRes] = await Promise.all([
          axios.get('http://localhost:4000/api/welcome'),
          axios.get('http://localhost:4000/api/version'),
        ]);
        setMessage(welcomeRes.data.message);
        setVersion(versionRes.data.version);
      } catch (err) {
        setMessage('Error al cargar welcome/version');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <CircularProgress />;

  return (
    <Box
      sx={{
        textAlign: 'center',
        padding: 4,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        minHeight: '100vh',
        bgcolor: '#f7f7f7',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          width: '100%',
          backgroundColor: '#fff',
          padding: 2,
          boxShadow: 1,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant="h6" gutterBottom sx={{ 
                                                color: '#888', 
                                                fontWeight: 'bold' 
                                                }}>
          e-Commerce Gapsi
        </Typography>
        <Box sx={{ borderRadius: '50%', padding: 1 }}>
          <i className="fas fa-ellipsis-v"></i>
        </Box>
      </Box>

      {/* Logo */}
      <Box mt={6} mb={2}>
        <img
          src={logo}
          alt="Gapsi logo"
          style={{
            width: 150,
            height: 150,
            borderRadius: '50%',
            border: '2px solid #0d6efd',
            objectFit: 'contain',
          }}
        />
      </Box>

      {/* Welcome Message */}
      <Typography variant="h5" 
        gutterBottom sx={{ 
                        color: '#888', 
                        fontWeight: 'bold' 
                        }}>
        {message}
      </Typography>

      {/* Continuar Button */}
      <Button
        variant="contained"
        color="primary"
        onClick={() => history.push('/providers')}
        sx={{ 
          mt: 2, 
          paddingX: 4, 
          fontWeight: 'bold', 
          fontSize: '20px',
          textTransform: 'none', 
        }}
      >
        Continuar
      </Button>

      {/* Version */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 16,
          right: 24,
          backgroundColor: '#fff',
          padding: '4px 12px',
          borderRadius: 4,
          boxShadow: 1,
        }}
      >
        <Typography variant="caption" color="textSecondary">
          versión {version}
        </Typography>
      </Box>
    </Box>
  );
}

export default Welcome;
