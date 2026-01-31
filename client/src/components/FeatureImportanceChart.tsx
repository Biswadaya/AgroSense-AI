import { Paper, Typography, Box } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
import type { FeatureImportance } from '@/types/api';

interface FeatureImportanceChartProps {
  data: FeatureImportance;
  title?: string;
}

const FeatureImportanceChart = ({ data, title = "Feature Importance" }: FeatureImportanceChartProps) => {
  const chartData = Object.entries(data)
    .map(([name, value]) => ({
      name,
      importance: Number((value * 100).toFixed(1)),
    }))
    .sort((a, b) => b.importance - a.importance);

  return (
    <Paper sx={{ p: 3, height: '100%' }} elevation={2}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: 'text.primary', mb: 3 }}>
        {title}
      </Typography>
      <Box sx={{ width: '100%', height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={chartData} 
            margin={{ top: 5, right: 10, left: 0, bottom: 70 }}
            aria-describedby="feature-importance-desc"
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 13, fill: '#1F2937', fontWeight: 500 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              label={{ 
                value: 'Importance (%)', 
                angle: -90, 
                position: 'insideLeft', 
                style: { fontSize: 13, fill: '#1F2937', fontWeight: 500 } 
              }}
              tick={{ fontSize: 13, fill: '#1F2937' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e5e7eb',
                borderRadius: 12,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                fontSize: '1rem',
              }}
              formatter={(value: number) => [`${value}%`, 'Importance']}
            />
            <Bar 
              dataKey="importance" 
              fill="#138808"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </Box>
      <Typography 
        id="feature-importance-desc" 
        variant="body2" 
        sx={{ display: 'block', mt: 2, color: 'text.secondary', fontSize: '1rem' }}
      >
        This chart shows the relative importance of each feature in making the prediction
      </Typography>
    </Paper>
  );
};

export default FeatureImportanceChart;
