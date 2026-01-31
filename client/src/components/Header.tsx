import { AppBar, Toolbar, Typography, Container, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import { Sprout } from 'lucide-react';
import LanguageToggle from './LanguageToggle';
import { useLanguage } from '@/contexts/LanguageContext';

const Header = () => {
  const { t } = useLanguage();

  return (
    <AppBar 
      position="static" 
      elevation={0} 
      sx={{ 
        bgcolor: 'white', 
        borderBottom: '2px solid',
        borderColor: 'primary.main',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ py: 2, justifyContent: 'space-between' }}>
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  bgcolor: 'primary.main',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Sprout size={28} color="white" />
              </Box>
              <Box>
                <Typography
                  variant="h5"
                  component="div"
                  sx={{ 
                    color: 'info.main',
                    fontWeight: 700,
                    letterSpacing: '-0.5px',
                    lineHeight: 1,
                  }}
                >
                  {t.common.appName}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ 
                    color: 'text.secondary',
                    display: 'block',
                    fontSize: '0.9rem',
                    mt: 0.5,
                  }}
                >
                  {t.common.tagline}
                </Typography>
              </Box>
            </Box>
          </Link>
          
          <LanguageToggle />
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
