// src/pages/AnomalyTable.jsx

import React, { useState, useEffect } from 'react';
import { Box, Typography, Paper, TextField, InputAdornment, IconButton } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';

// Example hardcoded anomaly dataset
const initialRows = [
  {
    id: 1,
    date: '2024-04-26',
    anomalyType: 'Network',
    description: 'Unusual spikes in network traffic.',
    severity: 'High',
    status: 'New',
  },
  {
    id: 2,
    date: '2024-04-25',
    anomalyType: 'Application',
    description: 'Error rate doubled in authentication module.',
    severity: 'Medium',
    status: 'Investigating',
  },
  {
    id: 3,
    date: '2024-04-24',
    anomalyType: 'Security',
    description: 'Suspicious login detected from new device.',
    severity: 'Critical',
    status: 'Resolved',
  },
  // More rows...
];

// Define columns for DataGrid
const columns = [
  { field: 'date', headerName: 'Date', type: 'date', flex: 1, minWidth: 120 },
  { field: 'anomalyType', headerName: 'Anomaly Type', flex: 1, minWidth: 130 },
  { field: 'description', headerName: 'Description', flex: 2, minWidth: 300 },
  {
    field: 'severity',
    headerName: 'Severity',
    flex: 1,
    minWidth: 110,
    sortable: true,
    filterable: true,
    // Customize cell style based on severity
    renderCell: ({ value }) => {
      const color =
        value === 'Critical'
          ? '#d32f2f'
          : value === 'High'
          ? '#f57c00'
          : value === 'Medium'
          ? '#1976d2'
          : '#388e3c';
      return (
        <Box
          sx={{
            color,
            fontWeight: 'bold',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          {value}
        </Box>
      );
    },
  },
  {
    field: 'status',
    headerName: 'Status',
    flex: 1,
    minWidth: 130,
    sortable: true,
    filterable: true,
    // Badge-like cell
    renderCell: ({ value }) => {
      let bgColor, textColor = '#fff';
      switch (value) {
        case 'New':
          bgColor = '#f50057';
          break;
        case 'Investigating':
          bgColor = '#ffa726';
          break;
        case 'Resolved':
          bgColor = '#66bb6a';
          textColor = '#000';
          break;
        default:
          bgColor = '#757575';
      }
      return (
        <Box
          sx={{
            bgcolor: bgColor,
            color: textColor,
            px: 1.5,
            py: 0.3,
            borderRadius: 1,
            textAlign: 'center',
            ml: 'auto',
            fontWeight: 'bold',
            fontSize: '0.85rem',
            minWidth: 80,
          }}
        >
          {value}
        </Box>
      );
    },
  },
];

export default function AnomalyTable() {
  const [rows, setRows] = useState(initialRows);
  const [searchText, setSearchText] = useState('');
  const [filteredRows, setFilteredRows] = useState(initialRows);

  // Filtering logic by search
  const requestSearch = (searchValue) => {
    setSearchText(searchValue);
    const search = searchValue.toLowerCase();
    const filtered = rows.filter(
      (row) =>
        row.anomalyType.toLowerCase().includes(search) ||
        row.description.toLowerCase().includes(search) ||
        row.severity.toLowerCase().includes(search) ||
        row.status.toLowerCase().includes(search) ||
        row.date.includes(search)
    );
    setFilteredRows(filtered);
  };

  // Clear search input
  const cancelSearch = () => {
    setSearchText('');
    setFilteredRows(rows);
  };

  // Simulate fetching data from API or JSON Server in useEffect if needed
  // useEffect(() => { fetchData() }, []);

  return (
    <Box>
      <Typography variant="h4" mb={3} fontWeight="bold">
        Anomaly Dataset
      </Typography>

      <Paper sx={{ mb: 2, p: 1 }}>
        <TextField
          fullWidth
          placeholder="Search anomalies by any field"
          variant="outlined"
          value={searchText}
          onChange={(e) => requestSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            endAdornment: (
              searchText && (
                <InputAdornment position="end">
                  <IconButton onClick={cancelSearch} aria-label="Clear search">
                    <ClearIcon />
                  </IconButton>
                </InputAdornment>
              )
            ),
          }}
          aria-label="Search anomalies"
        />
      </Paper>

      <Box sx={{ height: 540, width: '100%' }}>
        <DataGrid
          columns={columns}
          rows={filteredRows}
          pageSize={10}
          rowsPerPageOptions={[10, 25, 50]}
          disableSelectionOnClick
          sx={{
            fontSize: '0.9rem',
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: '#1976d2',
              color: '#fff',
              fontWeight: 'bold',
            },
          }}
          density="comfortable"
          autoHeight={false}
        />
      </Box>
    </Box>
  );
}