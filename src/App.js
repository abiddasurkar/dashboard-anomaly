import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, CssBaseline, Box, Button, Container } from '@mui/material';

import Dashboard from './pages/Dashboard';
import AnomalyTable from './pages/AnomalyTable';
import AnomalyTrends from './pages/AnomalyTrends';

export default function App() {
  return (
    <Router>
      <CssBaseline />
      <AppBar position="static" sx={{ mb: 3 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Anomaly Detection Dashboard
          </Typography>
          <Button color="inherit" component={Link} to="/">
            Dashboard
          </Button>
          <Button color="inherit" component={Link} to="/table">
            Data Table
          </Button>
          <Button color="inherit" component={Link} to="/trends">
            Trends
          </Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="xl" sx={{ minHeight: '80vh' }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/table" element={<AnomalyTable />} />
          <Route path="/trends" element={<AnomalyTrends />} />
        </Routes>
      </Container>
      <Box component="footer" sx={{ py: 2, textAlign: 'center', bgcolor: 'background.paper' }}>
        <Typography variant="caption" color="text.secondary">
          © {new Date().getFullYear()} Abid Dasurkar - Anomaly Detection Dashboard
        </Typography>
      </Box>
    </Router>
  );
}