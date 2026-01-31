import { Container, Box, Typography, Card, CardContent, CardActionArea, Grid, Paper, Alert, Collapse, IconButton } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Sprout, TrendingUp, FileText, Lightbulb, BarChart3, ChevronDown, ChevronUp, Clock } from 'lucide-react';
import { useState } from 'react';
import Header from '@/components/Header';
import { useLanguage } from '@/contexts/LanguageContext';
import { getRecentPredictions } from '@/utils/localStorage';

const Home = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [showTips, setShowTips] = useState(false);
  const recentPredictions = getRecentPredictions();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header />
      
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography 
            variant="h2" 
            component="h1" 
            gutterBottom
            sx={{ 
              fontWeight: 700,
              color: 'text.primary',
              mb: 2,
              fontSize: { xs: '2rem', md: '2.5rem' },
            }}
          >
            {t.home.title}
          </Typography>
          <Typography 
            variant="h6" 
            sx={{ 
              color: 'text.secondary',
              maxWidth: '900px',
              mx: 'auto',
              lineHeight: 1.8,
              mb: 2,
              fontSize: { xs: '1.1rem', md: '1.25rem' },
            }}
          >
            {t.home.subtitle}
          </Typography>
          <Alert 
            severity="info" 
            sx={{ 
              maxWidth: '800px', 
              mx: 'auto', 
              mt: 3,
              fontSize: '1rem',
              '& .MuiAlert-message': {
                width: '100%',
              },
            }}
          >
            <Typography variant="body2" sx={{ fontSize: '1rem' }}>
              💡 {t.home.confidenceNote}
            </Typography>
          </Alert>
        </Box>

        {/* Action Cards */}
        <Grid container spacing={4} sx={{ mb: 6 }}>
          <Grid xs={12} md={6}>
            <Card 
              elevation={3}
              sx={{
                height: '100%',
                transition: 'all 0.3s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 32px rgba(255, 153, 51, 0.2)',
                },
              }}
            >
              <CardActionArea 
                onClick={() => navigate('/predict-crop')}
                sx={{ 
                  p: 4,
                  minHeight: 300,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Box 
                  sx={{ 
                    width: 96, 
                    height: 96, 
                    borderRadius: '50%',
                    bgcolor: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 3,
                    boxShadow: '0 8px 24px rgba(255, 153, 51, 0.3)',
                  }}
                >
                  <Sprout size={48} color="white" strokeWidth={2.5} />
                </Box>
                <CardContent sx={{ textAlign: 'center', p: 0 }}>
                  <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 700, mb: 2 }}>
                    {t.home.findBestCrop}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.125rem', lineHeight: 1.7 }}>
                    {t.home.step2Desc}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>

          <Grid xs={12} md={6}>
            <Card 
              elevation={3}
              sx={{
                height: '100%',
                transition: 'all 0.3s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 32px rgba(19, 136, 8, 0.2)',
                },
              }}
            >
              <CardActionArea 
                onClick={() => navigate('/predict-yield')}
                sx={{ 
                  p: 4,
                  minHeight: 300,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Box 
                  sx={{ 
                    width: 96, 
                    height: 96, 
                    borderRadius: '50%',
                    bgcolor: 'secondary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 3,
                    boxShadow: '0 8px 24px rgba(19, 136, 8, 0.3)',
                  }}
                >
                  <TrendingUp size={48} color="white" strokeWidth={2.5} />
                </Box>
                <CardContent sx={{ textAlign: 'center', p: 0 }}>
                  <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 700, mb: 2 }}>
                    {t.home.estimateYield}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.125rem', lineHeight: 1.7 }}>
                    Enter crop details to estimate your expected yield
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        </Grid>

        {/* How it Works */}
        <Box sx={{ mb: 6 }}>
          <Typography 
            variant="h3" 
            component="h2" 
            align="center" 
            gutterBottom 
            sx={{ mb: 4, fontWeight: 700, color: 'info.main' }}
          >
            {t.home.howItWorks}
          </Typography>
          <Grid container spacing={3}>
            <Grid xs={12} md={4}>
              <Paper 
                elevation={2} 
                sx={{ 
                  p: 3, 
                  textAlign: 'center', 
                  height: '100%',
                  borderTop: '4px solid',
                  borderColor: 'primary.main',
                }}
              >
                <Box sx={{ 
                  width: 72, 
                  height: 72, 
                  borderRadius: '50%', 
                  bgcolor: 'primary.light', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 2,
                }}>
                  <FileText size={36} color="#FF9933" />
                </Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  {t.home.step1Title}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.125rem' }}>
                  {t.home.step1Desc}
                </Typography>
              </Paper>
            </Grid>

            <Grid xs={12} md={4}>
              <Paper 
                elevation={2} 
                sx={{ 
                  p: 3, 
                  textAlign: 'center', 
                  height: '100%',
                  borderTop: '4px solid',
                  borderColor: 'secondary.main',
                }}
              >
                <Box sx={{ 
                  width: 72, 
                  height: 72, 
                  borderRadius: '50%', 
                  bgcolor: 'secondary.light', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 2,
                }}>
                  <Sprout size={36} color="#138808" />
                </Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  {t.home.step2Title}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.125rem' }}>
                  {t.home.step2Desc}
                </Typography>
              </Paper>
            </Grid>

            <Grid xs={12} md={4}>
              <Paper 
                elevation={2} 
                sx={{ 
                  p: 3, 
                  textAlign: 'center', 
                  height: '100%',
                  borderTop: '4px solid',
                  borderColor: 'info.main',
                }}
              >
                <Box sx={{ 
                  width: 72, 
                  height: 72, 
                  borderRadius: '50%', 
                  bgcolor: 'info.light', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 2,
                }}>
                  <BarChart3 size={36} color="#2B4EA1" />
                </Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  {t.home.step3Title}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.125rem' }}>
                  {t.home.step3Desc}
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        {/* Helpful Tips */}
        <Paper elevation={2} sx={{ mb: 6, overflow: 'hidden' }}>
          <Box 
            sx={{ 
              p: 3, 
              bgcolor: 'primary.main', 
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
            }}
            onClick={() => setShowTips(!showTips)}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Lightbulb size={32} />
              <Typography variant="h5" sx={{ fontWeight: 600 }}>
                {t.home.helpfulTips}
              </Typography>
            </Box>
            <IconButton sx={{ color: 'white' }}>
              {showTips ? <ChevronUp /> : <ChevronDown />}
            </IconButton>
          </Box>
          <Collapse in={showTips}>
            <Box sx={{ p: 3 }}>
              <Grid container spacing={2}>
                {[t.home.tip1, t.home.tip2, t.home.tip3, t.home.tip4].map((tip, index) => (
                  <Grid xs={12} md={6} key={index}>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                      <Typography sx={{ color: 'primary.main', fontWeight: 700, fontSize: '1.25rem' }}>
                        {index + 1}.
                      </Typography>
                      <Typography variant="body1" sx={{ fontSize: '1.125rem' }}>
                        {tip}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Collapse>
        </Paper>

        {/* Recent Predictions */}
        {recentPredictions.length > 0 && (
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h4" 
              gutterBottom 
              sx={{ mb: 3, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}
            >
              <Clock size={28} />
              {t.home.recentPredictions}
            </Typography>
            <Grid container spacing={3}>
              {recentPredictions.map((pred) => (
                <Grid xs={12} md={4} key={pred.id}>
                  <Paper 
                    elevation={2} 
                    sx={{ 
                      p: 3,
                      borderLeft: '4px solid',
                      borderColor: pred.type === 'crop' ? 'primary.main' : 'secondary.main',
                    }}
                  >
                    <Typography variant="overline" sx={{ color: 'text.secondary', fontSize: '0.9rem' }}>
                      {pred.type === 'crop' ? 'Crop Recommendation' : 'Yield Prediction'}
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700, my: 1 }}>
                      {pred.result}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      {pred.topFactors}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(pred.timestamp).toLocaleDateString()}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default Home;
