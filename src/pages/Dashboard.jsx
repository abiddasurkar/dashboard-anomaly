

import { Box,Grid,Paper,Stack,Typography } from '@mui/material';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

// Import and initialize Highcharts modules like this:
require('highcharts/modules/heatmap')(Highcharts);
require('highcharts/modules/exporting')(Highcharts);

// Material UI components
// import { Box, Grid, Paper, Stack, Typography } from '@mui/material';




const KPI_DATA = [
  { title: 'Total Anomalies Today', value: 123, color: '#f44336' },
  { title: 'Anomaly Rate (%)', value: 7.5, color: '#2196f3' },
  { title: 'New Cases', value: 29, color: '#ff9800' },
];

const pieChartOptions = {
  chart: {
    type: 'pie',
    backgroundColor: null,
  },
  title: { text: 'Anomalies Distribution' },
  series: [
    {
      name: 'Count',
      colorByPoint: true,
      data: [
        { name: 'Network', y: 45, color: '#2196f3' },
        { name: 'Application', y: 26, color: '#ff9800' },
        { name: 'Security', y: 20, color: '#f44336' },
        { name: 'Others', y: 9, color: '#9e9e9e' },
      ],
    },
  ],
};

const heatmapOptions = {
  chart: { type: 'heatmap', backgroundColor: null, height: 250 },
  title: { text: 'Heatmap of Anomaly Severity' },
  xAxis: {
    categories: ['00:00', '02:00', '04:00', '06:00', '08:00', '10:00', '12:00', '14:00'],
  },
  yAxis: {
    categories: ['Network', 'App', 'Security', 'Others'],
    title: null,
  },
  colorAxis: {
    min: 0,
    minColor: '#FFFFFF',
    maxColor: '#f44336',
  },
  legend: { align: 'right', layout: 'vertical', margin: 0, verticalAlign: 'top', y: 25, symbolHeight: 280 },
  tooltip: {
    formatter: function () {
      return `${this.series.xAxis.categories[this.point.x]} - ${this.series.yAxis.categories[this.point.y]}: <b>${this.point.value}</b>`;
    },
  },
  series: [{
    name: 'Anomaly severity',
    borderWidth: 1,
    data: [
      [0, 0, 5], [1, 0, 10], [2, 0, 15], [3, 0, 12],
      [0, 1, 7], [1, 1, 0], [2, 1, 5], [3, 1, 6],
      [0, 2, 2], [1, 2, 9], [2, 2, 4], [3, 2, 3],
      [0, 3, 3], [1, 3, 6], [2, 3, 8], [3, 3, 4],
    ],
    dataLabels: {
      enabled: true,
      color: '#000000',
    },
  }],
};

const smallBarOptions = {
  chart: { type: 'column', backgroundColor: null, height: 240 },
  title: { text: 'Anomaly Cases Over the Week' },
  xAxis: {
    categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
  yAxis: {
    min: 0,
    title: { text: 'Number of Cases' },
  },
  series: [
    {
      name: 'New Cases',
      data: [5, 8, 7, 10, 3, 9, 12],
      color: '#f44336',
    },
  ],
};

export default function Dashboard() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={3}>
        {/* KPIs Left Column */}
        <Grid item xs={12} md={4}>
          <Stack spacing={3}>
            {KPI_DATA.map(({ title, value, color }) => (
              <Paper key={title} sx={{ p: 3, bgcolor: color, color: '#fff', borderRadius: 2 }}>
                <Typography variant="h6" gutterBottom>{title}</Typography>
                <Typography variant="h3" fontWeight="bold">{value}</Typography>
              </Paper>
            ))}
          </Stack>
        </Grid>
        {/* Pie chart right top */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ height: 350, p: 2, borderRadius: 2 }}>
            <HighchartsReact highcharts={Highcharts} options={pieChartOptions} />
          </Paper>
          {/* Heatmap below */}
          <Paper sx={{ mt: 4, mb: 2, height: 300, borderRadius: 2, p: 2 }}>
            <HighchartsReact highcharts={Highcharts} options={heatmapOptions} />
          </Paper>
          {/* Additional small bar chart */}
          <Paper sx={{ height: 260, borderRadius: 2, p: 2 }}>
            <HighchartsReact highcharts={Highcharts} options={smallBarOptions} />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}