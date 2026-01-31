import { ToggleButton, ToggleButtonGroup, Box } from '@mui/material';
import { useLanguage } from '@/contexts/LanguageContext';

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();

  const handleChange = (_event: React.MouseEvent<HTMLElement>, newLanguage: 'en' | 'hi') => {
    if (newLanguage !== null) {
      setLanguage(newLanguage);
    }
  };

  return (
    <Box>
      <ToggleButtonGroup
        value={language}
        exclusive
        onChange={handleChange}
        aria-label="language selector"
        size="small"
      >
        <ToggleButton 
          value="en" 
          aria-label="english"
          sx={{
            px: 2,
            py: 1,
            fontSize: '1rem',
            fontWeight: 600,
            '&.Mui-selected': {
              backgroundColor: 'primary.main',
              color: 'white',
              '&:hover': {
                backgroundColor: 'primary.dark',
              },
            },
          }}
        >
          EN
        </ToggleButton>
        <ToggleButton 
          value="hi" 
          aria-label="hindi"
          sx={{
            px: 2,
            py: 1,
            fontSize: '1rem',
            fontWeight: 600,
            '&.Mui-selected': {
              backgroundColor: 'primary.main',
              color: 'white',
              '&:hover': {
                backgroundColor: 'primary.dark',
              },
            },
          }}
        >
          हिन्दी
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
};

export default LanguageToggle;
