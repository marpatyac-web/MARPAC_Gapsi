import React, { useEffect, useState, useCallback } from 'react';
import api from '../services/api';
import ProviderForm from './ProviderForm';
import useVirtualScroll from '../hooks/useVirtualScroll';
import { Box, Button, List, ListItem, ListItemText, IconButton, Divider, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const ITEM_HEIGHT = 72; // altura estimada por ítem en px

function ProviderList() {
  const [providers, setProviders] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchProviders = useCallback(async (p = 1) => {
    setLoading(true);
    try {
      const res = await api.get('/providers', {
        params: { page: p, limit }
      });
      const newProviders = res.data.providers;
      if (p === 1) {
        setProviders(newProviders);
      } else {
        setProviders(prev => [...prev, ...newProviders]);
      }
      setTotal(res.data.total);
    } catch (err) {
      console.error('Error fetching providers', err);
    } finally {
      setLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    fetchProviders(1);
  }, [fetchProviders]);

  const fetchMore = () => {
    if (providers.length < total) {
      const next = page + 1;
      fetchProviders(next);
      setPage(next);
    }
  };

  const { containerRef, visibleStart, visibleCount } = useVirtualScroll({
    itemHeight: ITEM_HEIGHT,
    fetchMore,
    totalCount: total
  });

  const handleDelete = async (id) => {
    try {
      await api.delete(`/providers/${id}`);
      setProviders(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      console.error('Error deleting provider', err);
    }
  };

  const handleAdd = (newProv) => {
    // agrega al inicio
    setProviders(prev => [newProv, ...prev]);
  };

  // Subconjunto visible
  const visibleSlice = providers.slice(visibleStart, visibleStart + visibleCount);

  return (
    <Box>
      <Typography variant="h5" mb={2}>Proveedores</Typography>

      <ProviderForm onAdded={handleAdd} />

      <Box
        sx={{
          height: ITEM_HEIGHT * 5, // mostrar 5 ítems visibles a la vez
          overflowY: 'auto',
          border: '1px solid #ddd'
        }}
        ref={containerRef}
      >
        <List>
          {visibleSlice.map((prov, idx) => (
            <React.Fragment key={prov.id}>
              <ListItem
                style={{
                  height: ITEM_HEIGHT,
                  transform: `translateY(${(visibleStart + idx) * ITEM_HEIGHT}px)`,
                  position: 'absolute',
                  width: '100%'
                }}
              >
                <ListItemText
                  primary={prov.name}
                  secondary={`${prov.razonSocial} — ${prov.direccion}`}
                />
                <IconButton edge="end" onClick={() => handleDelete(prov.id)}>
                  <DeleteIcon />
                </IconButton>
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>
        <div style={{ height: providers.length * ITEM_HEIGHT + 'px', width: '1px' }} />
      </Box>

      {loading && <Typography mt={2}>Cargando...</Typography>}
      {providers.length >= total && (
        <Typography mt={2}>No hay más proveedores</Typography>
      )}
    </Box>
  );
}

export default ProviderList;
