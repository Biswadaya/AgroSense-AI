import { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Alert,
  Grid,
  CircularProgress,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Tooltip,
  IconButton,
} from '@mui/material';
import { Info, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';
import { predictYield } from '@/api/client';
import type { YieldPredictRequest, FeatureImportance } from '@/types/api';
import Header from '@/components/Header';
import FeatureImportanceChart from '@/components/FeatureImportanceChart';
import { useLanguage } from '@/contexts/LanguageContext';
import { savePrediction } from '@/utils/localStorage';
import { CROPS, SEASONS, STATES, EXAMPLE_YIELD_DATA } from '@/data/cropData';

const PredictYield = () => {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState<YieldPredictRequest>({
    Crop: 0,
    Crop_Year: new Date().getFullYear(),
    Season: 0,
    State: 0,
    Area: 0,
    Production: 0,
    Annual_Rainfall: 0,
    Fertilizer: 0,
    Pesticide: 0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    predictedYield: number;
    featureImportance: FeatureImportance;
    topFactors: string;
  } | null>(null);

  const handleChange = (field: keyof YieldPredictRequest) => (
    e: React.ChangeEvent<HTMLInputElement | { value: unknown }>
  ) => {
    const value = e.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: value === '' ? 0 : parseFloat(value as string),
    }));
  };

  const loadExample = () => {
    setFormData(EXAMPLE_YIELD_DATA);
    toast.success(t.common.example + ' loaded!');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    const hasAllValues = Object.values(formData).every(val => val > 0);
    if (!hasAllValues) {
      setError(t.yield.errorMessage);
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await predictYield(formData); // returns YieldPredictResponse
      if (!response || response.success !== true) throw new Error("Prediction failed");

      const predicted = response.predicted_yield;

      if (response.success) {
        const sortedFeatures = Object.entries(response.feature_importance)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 2);

        const topFactors = sortedFeatures
          .map(([name]) => name)
          .join(' and ');

        setResult({
          predictedYield: response.predicted_yield,
          featureImportance: response.feature_importance,
          topFactors,
        });

        // Save to localStorage
        savePrediction({
          type: 'yield',
          result: `${response.predicted_yield.toFixed(2)} t/ha`,
          topFactors: `${t.yield.topFactors}: ${topFactors}`,
          inputs: formData,
        });
      }
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || err.response?.data?.message || t.yield.errorMessage;
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      Crop: 0,
      Crop_Year: new Date().getFullYear(),
      Season: 0,
      State: 0,
      Area: 0,
      Production: 0,
      Annual_Rainfall: 0,
      Fertilizer: 0,
      Pesticide: 0,
    });
    setResult(null);
    setError(null);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header />

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{ fontWeight: 700, mb: 1, color: 'info.main' }}
        >
          {t.yield.pageTitle}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, fontSize: '1.125rem' }}>
          {t.yield.pageDesc}
        </Typography>

        <Grid container spacing={4}>
          {/* Form */}
          <Grid xs={12} lg={result ? 5 : 12}>
            <Paper sx={{ p: { xs: 3, md: 4 } }} elevation={3}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'secondary.main' }}>
                  {t.yield.formTitle}
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={loadExample}
                  startIcon={<Info size={18} />}
                >
                  {t.common.tryExample}
                </Button>
              </Box>

              <form onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  <Grid xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {t.yield.crop} *
                      </Typography>
                      <Tooltip title={t.yield.cropHelper} arrow>
                        <IconButton size="small">
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <FormControl fullWidth required>
                      <Select
                        value={formData.Crop || ''}
                        onChange={handleChange('Crop') as any}
                        displayEmpty
                      >
                        <MenuItem value="" disabled>
                          <em>{t.yield.cropPlaceholder}</em>
                        </MenuItem>
                        {CROPS.map((crop) => (
                          <MenuItem key={crop.id} value={crop.id}>
                            {language === 'hi' ? crop.nameHi : crop.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {t.yield.cropYear} *
                      </Typography>
                      <Tooltip title={t.yield.cropYearHelper} arrow>
                        <IconButton size="small">
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <TextField
                      required
                      fullWidth
                      type="number"
                      value={formData.Crop_Year || ''}
                      onChange={handleChange('Crop_Year')}
                      inputProps={{ step: 1, min: 1900, max: 2100 }}
                      placeholder={t.yield.cropYearPlaceholder}
                      helperText={t.yield.cropYearHelper}
                    />
                  </Grid>

                  <Grid xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {t.yield.season} *
                      </Typography>
                      <Tooltip title={t.yield.seasonHelper} arrow>
                        <IconButton size="small">
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <FormControl fullWidth required>
                      <Select
                        value={formData.Season || ''}
                        onChange={handleChange('Season') as any}
                        displayEmpty
                      >
                        <MenuItem value="" disabled>
                          <em>{t.yield.seasonPlaceholder}</em>
                        </MenuItem>
                        {SEASONS.map((season) => (
                          <MenuItem key={season.id} value={season.id}>
                            {language === 'hi' ? season.nameHi : season.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {t.yield.state} *
                      </Typography>
                      <Tooltip title={t.yield.stateHelper} arrow>
                        <IconButton size="small">
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <FormControl fullWidth required>
                      <Select
                        value={formData.State || ''}
                        onChange={handleChange('State') as any}
                        displayEmpty
                      >
                        <MenuItem value="" disabled>
                          <em>{t.yield.statePlaceholder}</em>
                        </MenuItem>
                        {STATES.map((state) => (
                          <MenuItem key={state.id} value={state.id}>
                            {language === 'hi' ? state.nameHi : state.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {t.yield.area} *
                      </Typography>
                      <Tooltip title={t.yield.areaHelper} arrow>
                        <IconButton size="small">
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <TextField
                      required
                      fullWidth
                      type="number"
                      value={formData.Area || ''}
                      onChange={handleChange('Area')}
                      inputProps={{ step: 'any', min: 0 }}
                      placeholder={t.yield.areaPlaceholder}
                      helperText={t.yield.areaHelper}
                    />
                  </Grid>

                  <Grid xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {t.yield.production} *
                      </Typography>
                      <Tooltip title={t.yield.productionHelper} arrow>
                        <IconButton size="small">
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <TextField
                      required
                      fullWidth
                      type="number"
                      value={formData.Production || ''}
                      onChange={handleChange('Production')}
                      inputProps={{ step: 'any', min: 0 }}
                      placeholder={t.yield.productionPlaceholder}
                      helperText={t.yield.productionHelper}
                    />
                  </Grid>

                  <Grid xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {t.yield.annualRainfall} *
                      </Typography>
                      <Tooltip title={t.yield.annualRainfallHelper} arrow>
                        <IconButton size="small">
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <TextField
                      required
                      fullWidth
                      type="number"
                      value={formData.Annual_Rainfall || ''}
                      onChange={handleChange('Annual_Rainfall')}
                      inputProps={{ step: 'any', min: 0 }}
                      placeholder={t.yield.annualRainfallPlaceholder}
                      helperText={t.yield.annualRainfallHelper}
                    />
                  </Grid>

                  <Grid xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {t.yield.fertilizer} *
                      </Typography>
                      <Tooltip title={t.yield.fertilizerHelper} arrow>
                        <IconButton size="small">
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <TextField
                      required
                      fullWidth
                      type="number"
                      value={formData.Fertilizer || ''}
                      onChange={handleChange('Fertilizer')}
                      inputProps={{ step: 'any', min: 0 }}
                      placeholder={t.yield.fertilizerPlaceholder}
                      helperText={t.yield.fertilizerHelper}
                    />
                  </Grid>

                  <Grid xs={12}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {t.yield.pesticide} *
                      </Typography>
                      <Tooltip title={t.yield.pesticideHelper} arrow>
                        <IconButton size="small">
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <TextField
                      required
                      fullWidth
                      type="number"
                      value={formData.Pesticide || ''}
                      onChange={handleChange('Pesticide')}
                      inputProps={{ step: 'any', min: 0 }}
                      placeholder={t.yield.pesticidePlaceholder}
                      helperText={t.yield.pesticideHelper}
                    />
                  </Grid>

                  {error && (
                    <Grid xs={12}>
                      <Alert severity="error" sx={{ fontSize: '1rem' }}>{error}</Alert>
                    </Grid>
                  )}

                  <Grid xs={12}>
                    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        disabled={loading}
                        sx={{
                          flex: 1,
                          minWidth: 200,
                          bgcolor: 'secondary.main',
                          '&:hover': {
                            bgcolor: 'secondary.dark',
                          },
                        }}
                      >
                        {loading ? <CircularProgress size={28} color="inherit" /> : t.yield.predictYield}
                      </Button>
                      <Button
                        type="button"
                        variant="outlined"
                        size="large"
                        onClick={handleReset}
                        sx={{ minWidth: 120 }}
                      >
                        {t.common.reset}
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </form>
            </Paper>
          </Grid>

          {/* Results */}
          {result && (
            <Grid xs={12} lg={7}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {/* Prediction Card */}
                <Paper sx={{ p: 4, textAlign: 'center' }} elevation={3}>
                  <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '1rem' }}>
                    {t.yield.estimatedYield}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mt: 2 }}>
                    <TrendingUp size={48} color="#138808" />
                    <Typography
                      variant="h2"
                      sx={{
                        fontWeight: 700,
                        color: 'secondary.main',
                      }}
                    >
                      {result.predictedYield.toFixed(2)}
                    </Typography>
                  </Box>
                  <Typography variant="h6" sx={{ color: 'text.secondary', mt: 1 }}>
                    {t.yield.tonnesPerHectare}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ mt: 3, color: 'text.secondary', fontSize: '1.125rem' }}
                  >
                    {t.yield.topFactors}: <strong>{result.topFactors}</strong>
                  </Typography>
                </Paper>

                {/* Practical Tip */}
                <Paper sx={{ p: 4, borderLeft: '4px solid', borderColor: 'secondary.main' }} elevation={3}>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, color: 'secondary.main' }}>
                    💡 {t.crop.practicalAdvice}
                  </Typography>
                  <Typography variant="body1" sx={{ fontSize: '1.125rem' }}>
                    {t.yield.practicalTip}
                  </Typography>
                </Paper>

                {/* Chart */}
                <FeatureImportanceChart data={result.featureImportance} title={t.crop.featureImportance} />
              </Box>
            </Grid>
          )}
        </Grid>
      </Container>
    </Box>
  );
};

export default PredictYield;
