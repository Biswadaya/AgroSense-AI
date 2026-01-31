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
  Chip,
  Tooltip,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { Info, CheckCircle2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { predictCrop } from '@/api/client';
import type { CropPredictRequest, FeatureImportance } from '@/types/api';
import Header from '@/components/Header';
import FeatureImportanceChart from '@/components/FeatureImportanceChart';
import { useLanguage } from '@/contexts/LanguageContext';
import { savePrediction } from '@/utils/localStorage';
import { EXAMPLE_CROP_DATA } from '@/data/cropData';
import enTranslations from '@/locales/en.json';

const PredictCrop = () => {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState<CropPredictRequest>({
    N: 0,
    P: 0,
    K: 0,
    temperature: 0,
    humidity: 0,
    ph: 0,
    rainfall: 0,
  });

  const [loading, setLoading] = useState(false);

  type FeatureImportance = Record<string, number>;

  type ChartPoint = { name: string; value: number };

  interface PredictResult {
    prediction: string;
    featureImportance: FeatureImportance;
    topFactors: string;
    chartData: ChartPoint[]; // <- add this
  }

  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PredictResult | null>(null);

  const handleChange = (field: keyof CropPredictRequest) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: value === '' ? 0 : parseFloat(value),
    }));
  };

  const loadExample = () => {
    setFormData(EXAMPLE_CROP_DATA);
    toast.success(t.common.example + ' loaded!');
  };

  // helpers (put near top of file or in utils)
  const numeric = (v: unknown) => {
    const n = typeof v === "number" ? v : Number(v);
    return Number.isFinite(n) ? n : NaN;
  };

  // Optional: map keys to display names (Indian-farmer friendly)
  const friendlyName = (key: string) => {
    const map: Record<string, string> = {
      N: "Nitrogen (N)",
      P: "Phosphorous (P)",
      K: "Potassium (K)",
      temperature: "Temperature (°C)",
      humidity: "Humidity (%)",
      ph: "Soil pH",
      rainfall: "Rainfall (mm)",
      // add more if needed
    };
    return map[key] ?? key;
  };

  const toChartData = (fi: Record<string, any>) => {
    return Object.entries(fi)
      .map(([name, val]) => ({ name, value: numeric(val) }))
      .filter((d) => !Number.isNaN(d.value))
      .sort((a, b) => b.value - a.value);
  };


  // updated handleSubmit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation: check presence and numeric values
    const allPresent = Object.values(formData).every(v => v !== undefined && v !== null && !Number.isNaN(Number(v)));
    if (!allPresent) {
      setError(t.crop.validationError);
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const resp = await predictCrop(formData);
      // debug log to inspect exact shape
      console.debug("predictCrop response payload:", resp);

      // resp should be { success: true, prediction: 'rice', feature_importance: {...} }
      if (!resp || resp.success !== true) {
        // If server returns a wrapper e.g. { data: { ... } }, try to unwrap gracefully
        const maybePayload = resp?.data ?? resp;
        if (!maybePayload || maybePayload.success !== true) {
          throw new Error("Invalid server response");
        }
      }

      // Final normalization: ensure we have the inner object
      const payload = resp?.data ?? resp; // handles both axiosRes.data or raw payload
      const resultObj = payload?.data ?? payload; // handles extra nesting if backend used { data: {...} }

      if (!resultObj) throw new Error("Empty response from server");

      // Defensive: ensure feature_importance exists and is an object
      const rawFI = (resultObj.feature_importance && typeof resultObj.feature_importance === "object")
        ? resultObj.feature_importance
        : {};

      // Convert to chart-friendly array
      const chartData = Object.entries(rawFI)
        .map(([name, val]) => ({ name, value: Number(val) }))
        .filter(d => !Number.isNaN(d.value))
        .sort((a, b) => b.value - a.value);

      const top2 = chartData.slice(0, 2).map(pt => friendlyName(pt.name)).join(" and ");

      setResult({
        prediction: String(resultObj.prediction ?? ""),
        featureImportance: rawFI,
        chartData,
        topFactors: top2,
      });

      // persist if needed
      savePrediction({
        type: "crop",
        result: resultObj.prediction,
        topFactors: `${t.crop.topReasonsText} ${top2}`,
        inputs: formData,
      });
    } catch (err: any) {
      console.error("Prediction error:", err);
      const msg = err?.response?.data?.error || err?.message || t.crop.errorMessage;
      setError(msg);
    } finally {
      setLoading(false);
    }
  };




  const handleReset = () => {
    setFormData({
      N: 0,
      P: 0,
      K: 0,
      temperature: 0,
      humidity: 0,
      ph: 0,
      rainfall: 0,
    });
    setResult(null);
    setError(null);
  };

  const getPracticalAdvice = (crop: string) => {
    const cropLower = crop.toLowerCase();
    const advice = enTranslations.advice[cropLower as keyof typeof enTranslations.advice] ||
      enTranslations.advice.default;

    if (language === 'hi') {
      // Return Hindi advice if available
      return advice;
    }
    return advice;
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
          {t.crop.pageTitle}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, fontSize: '1.125rem' }}>
          {t.crop.pageDesc}
        </Typography>

        <Grid container spacing={4}>
          {/* Form */}
          <Grid xs={12} lg={result ? 5 : 12}>
            <Paper sx={{ p: { xs: 3, md: 4 } }} elevation={3}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {t.crop.formTitle}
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
                        {t.crop.nitrogen} *
                      </Typography>
                      <Tooltip title={t.crop.nitrogenHelper} arrow>
                        <IconButton size="small">
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <TextField
                      required
                      fullWidth
                      type="number"
                      value={formData.N || ''}
                      onChange={handleChange('N')}
                      inputProps={{ step: 'any', min: 0 }}
                      placeholder={t.crop.nitrogenPlaceholder}
                      helperText={t.crop.nitrogenHelper}
                    />
                  </Grid>

                  <Grid xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {t.crop.phosphorus} *
                      </Typography>
                      <Tooltip title={t.crop.phosphorusHelper} arrow>
                        <IconButton size="small">
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <TextField
                      required
                      fullWidth
                      type="number"
                      value={formData.P || ''}
                      onChange={handleChange('P')}
                      inputProps={{ step: 'any', min: 0 }}
                      placeholder={t.crop.phosphorusPlaceholder}
                      helperText={t.crop.phosphorusHelper}
                    />
                  </Grid>

                  <Grid xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {t.crop.potassium} *
                      </Typography>
                      <Tooltip title={t.crop.potassiumHelper} arrow>
                        <IconButton size="small">
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <TextField
                      required
                      fullWidth
                      type="number"
                      value={formData.K || ''}
                      onChange={handleChange('K')}
                      inputProps={{ step: 'any', min: 0 }}
                      placeholder={t.crop.potassiumPlaceholder}
                      helperText={t.crop.potassiumHelper}
                    />
                  </Grid>

                  <Grid xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {t.crop.temperature} *
                      </Typography>
                      <Tooltip title={t.crop.temperatureHelper} arrow>
                        <IconButton size="small">
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <TextField
                      required
                      fullWidth
                      type="number"
                      value={formData.temperature || ''}
                      onChange={handleChange('temperature')}
                      inputProps={{ step: 'any' }}
                      placeholder={t.crop.temperaturePlaceholder}
                      helperText={t.crop.temperatureHelper}
                    />
                  </Grid>

                  <Grid xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {t.crop.humidity} *
                      </Typography>
                      <Tooltip title={t.crop.humidityHelper} arrow>
                        <IconButton size="small">
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <TextField
                      required
                      fullWidth
                      type="number"
                      value={formData.humidity || ''}
                      onChange={handleChange('humidity')}
                      inputProps={{ step: 'any', min: 0, max: 100 }}
                      placeholder={t.crop.humidityPlaceholder}
                      helperText={t.crop.humidityHelper}
                    />
                  </Grid>

                  <Grid xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {t.crop.ph} *
                      </Typography>
                      <Tooltip title={t.crop.phHelper} arrow>
                        <IconButton size="small">
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <TextField
                      required
                      fullWidth
                      type="number"
                      value={formData.ph || ''}
                      onChange={handleChange('ph')}
                      inputProps={{ step: 'any', min: 0, max: 14 }}
                      placeholder={t.crop.phPlaceholder}
                      helperText={t.crop.phHelper}
                    />
                  </Grid>

                  <Grid xs={12}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {t.crop.rainfall} *
                      </Typography>
                      <Tooltip title={t.crop.rainfallHelper} arrow>
                        <IconButton size="small">
                          <Info size={18} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <TextField
                      required
                      fullWidth
                      type="number"
                      value={formData.rainfall || ''}
                      onChange={handleChange('rainfall')}
                      inputProps={{ step: 'any', min: 0 }}
                      placeholder={t.crop.rainfallPlaceholder}
                      helperText={t.crop.rainfallHelper}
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
                          bgcolor: 'primary.main',
                          '&:hover': {
                            bgcolor: 'primary.dark',
                          },
                        }}
                      >
                        {loading ? <CircularProgress size={28} color="inherit" /> : t.crop.predictCrop}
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
                    {t.crop.recommendedCrop}
                  </Typography>
                  <Chip
                    label={result.prediction}
                    icon={<CheckCircle2 size={24} />}
                    sx={{
                      mt: 2,
                      fontSize: '1.75rem',
                      fontWeight: 700,
                      height: 'auto',
                      py: 2,
                      px: 4,
                      bgcolor: 'secondary.main',
                      color: 'white',
                      textTransform: 'capitalize',
                      '& .MuiChip-icon': {
                        color: 'white',
                        fontSize: '1.75rem',
                      },
                    }}
                  />
                  <Typography
                    variant="body1"
                    sx={{ mt: 3, color: 'text.secondary', fontSize: '1.125rem' }}
                  >
                    {t.crop.topReasons}: <strong>{result.topFactors}</strong>
                  </Typography>
                </Paper>

                {/* Practical Advice */}
                <Paper sx={{ p: 4 }} elevation={3}>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, color: 'primary.main', mb: 2 }}>
                    {t.crop.practicalAdvice}
                  </Typography>
                  <List>
                    {getPracticalAdvice(result.prediction).map((advice, index) => (
                      <ListItem key={index} sx={{ px: 0 }}>
                        <ListItemIcon sx={{ minWidth: 40 }}>
                          <CheckCircle2 size={24} color="#138808" />
                        </ListItemIcon>
                        <ListItemText
                          primary={advice}
                          primaryTypographyProps={{ fontSize: '1.125rem' }}
                        />
                      </ListItem>
                    ))}
                  </List>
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

export default PredictCrop;
