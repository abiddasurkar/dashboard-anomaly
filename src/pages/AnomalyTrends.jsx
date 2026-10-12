// src/pages/AnomalyTrends.jsx

import React, { useState } from 'react';
import { Box, Typography, Paper, FormControl, InputLabel, Select, MenuItem, useTheme } from '@mui/material';
import Highcharts from 'highcharts/highstock';
import HighchartsReact from 'highcharts-react-official';

// Sample timeseries data with anomalies flagged (timestamps and values)
const sampleSeriesData = [
  [Date.UTC(2024, 3, 1), 50],
  [Date.UTC(2024, 3, 2), 55],
  [Date.UTC(2024, 3, 3), 60],
  [Date.UTC(2024, 3, 4), 40],
  [Date.UTC(2024, 3, 5), 90], // Anomaly spike
  [Date.UTC(2024, 3, 6), 45],
  [Date.UTC(2024, 3, 7), 50],
  // ...
];

const groupByOptions = ['Day', 'Week', 'Month'];

export default function AnomalyTrends() {
  const theme = useTheme();
  const [groupBy, setGroupBy] = useState('Day');

  const handleGroupChange = (event) => {
    setGroupBy(event.target.value);
  };

  // Configure options based on groupBy - in real apps this would affect data granularity
  const options = {
    chart: {
      zoomType: 'x',
      backgroundColor: theme.palette.background.paper,
      height: 450,
    },
    title: {
      text: 'Anomaly Trend Over Time',
      style: { color: theme.palette.text.primary },
    },
    xAxis: {
      type: 'datetime',
      title: { text: 'Date', style: { color: theme.palette.text.secondary } },
    },
    yAxis: {
      title: { text: 'Anomaly Score', style: { color: theme.palette.text.secondary } },
      min: 0,
      max: 100,
    },
    tooltip: {
      xDateFormat: '%A, %b %e, %Y',
      pointFormat: '<b>{point.y}</b>',
    },
    series: [
      {
        name: 'Anomaly Score',
        data: sampleSeriesData,
        color: theme.palette.primary.main,
        marker: {
          enabled: true,
          radius: 3,
          symbol: 'circle',
          lineWidth: 1,
          lineColor: theme.palette.primary.dark,
        },
        turboThreshold: 10000,
      },
    ],
    navigator: { enabled: true },
    scrollbar: { enabled: true },
    rangeSelector: { enabled: true },
    credits: { enabled: false },
  };

  return (
    <Box>
      <Typography variant="h4" mb={3} fontWeight="bold" textAlign="center">
        Anomaly Trend Analysis
      </Typography>

      <Paper sx={{ p: 2, maxWidth: 300, mb: 4, mx: 'auto' }}>
        <FormControl fullWidth>
          <InputLabel id="groupby-select-label">Group By</InputLabel>
          <Select
            labelId="groupby-select-label"
            id="groupby-select"
            value={groupBy}
            label="Group By"
            onChange={handleGroupChange}
          >
            {groupByOptions.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Paper>

      <Paper sx={{ p: 1 }}>
        <HighchartsReact highcharts={Highcharts} constructorType="stockChart" options={options} />
      </Paper>
    </Box>
  );
}