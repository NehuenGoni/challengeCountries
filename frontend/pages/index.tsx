import { Box, Typography, List, ListItem, ListItemText, CircularProgress } from '@mui/material';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';
import NavBar from '@/components/NavBar';

const HomePage = () => {
  const [countries, setCountries] = useState<unknown[]>([]);
  const [loading, setLoading] = useState<boolean>(true);


  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await axios.get('/api/countries');
        setCountries(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching countries:', error)
        setLoading(false)
      }
    };

    fetchCountries();
  }, []);


  return (
    <Box>
    <NavBar />
    <Box sx={{ padding: 4, backgroundColor: '#fafafa', borderRadius: 2 }}>

      <Typography variant="h4" component="h1" gutterBottom sx={{ color: 'primary.main' }}>
        Available Countries
      </Typography>
      
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <List sx={{ marginBottom: 4 }}>
          {countries.map((country: unknown, index: number) => (
            <ListItem key={index} disablePadding sx={{ marginBottom: 2 }}>
              <Link
                href={{
                  pathname: `/country/${country.countryCode}`,
                  query: { name: country.name },
                }}
                passHref
              >
                <Typography
                  component="a"
                  sx={{
                    color: 'primary.main',
                    '&:hover': { color: 'primary.light' },
                    fontWeight: 'bold',
                    textDecoration: 'none', // Eliminar subrayado por defecto
                  }}
                >
                  <ListItemText primary={country.name} />
                </Typography>
              </Link>
            </ListItem>
          ))}
        </List>
      )}
    </Box>
    </Box>
  );
};


export default HomePage;
