import React, { useState } from 'react';
import api from '../services/api';
import { Box, TextField, Button, Alert } from '@mui/material';

function ProviderForm({ onAdded }) {
  const [name, setName] = useState('');
  const [razonSocial, setRazonSocial] = useState('');
  const [direccion, setDireccion] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/providers', { name, razonSocial, direccion });
      onAdded(res.data);
      setName('');
      setRazonSocial('');
      setDireccion('');
    } catch (err) {
      console.error('Error adding provider', err);
      if (err.response && err.response.status === 409) {
        setError('Proveedor duplicado');
      } else {
        setError('Error al agregar proveedor');
      }
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} mb={2} display="flex" gap={2} flexWrap="wrap">
      <TextField
        label="Nombre"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />
      <TextField
        label="Razón Social"
        value={razonSocial}
        onChange={e => setRazonSocial(e.target.value)}
        required
      />
      <TextField
        label="Dirección"
        value={direccion}
        onChange={e => setDireccion(e.target.value)}
      />
      <Button type="submit" variant="contained">Agregar</Button>
      {error && <Alert severity="error" sx={{ width: '100%' }}>{error}</Alert>}
    </Box>
  );
}

export default ProviderForm;
