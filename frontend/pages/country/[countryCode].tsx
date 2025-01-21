import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, List, ListItem, ListItemText} from '@mui/material';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import Link from 'next/link';
import NavBar from '@/components/NavBar';

interface CountryInfo {
    flagUrl: string;
    borders: string[];
    populationData: {
      year: number;
      population: number;
    }[];
  }


const CountryInfoPage = () => {
  const [countryInfo, setCountryInfo] = useState<CountryInfo | null>(null);
  const router = useRouter();
  const { countryCode, name } = router.query; 

  console.log(countryCode, name)

  useEffect(() => {
    if (!countryCode) return;

    const fetchCountryInfo = async () => {
      try {
        const response = await axios.get(`/api/country-info/${countryCode}`);
        setCountryInfo(response.data);
      } catch (error) {
        console.error('Error fetching country info:', error);
      }
    };

    fetchCountryInfo();
  }, [countryCode]);


  if (!countryInfo) return <p>Loading...</p>;

  const populationData = countryInfo.populationData.find(
    (data: { country: string }) => data.country === name
  );

  console.log(countryInfo)

  const populationCounts = populationData.populationCounts

  const flagData = countryInfo.flagUrl.data.find(
    (data: {name: string }) => data.name === name
  )

  console.log(flagData.flag)

  return (
    <Box>
    <NavBar />
    <Box sx={{ padding: 4, backgroundColor: '#f5f5f5', borderRadius: 2 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: 'primary.main' }}>
        {populationData?.country}
      </Typography>
  
      <Typography variant="subtitle1" gutterBottom sx={{ color: 'text.secondary' }}>
        Country Code: {countryInfo?.countryCode}
      </Typography>
  
      <Box sx={{ textAlign: 'center', marginY: 2 }}>
        <img
          src={flagData.flag}
          alt={`Flag of ${countryInfo?.commonName}`}
          style={{ width: 200, border: '1px solid #ccc', borderRadius: '8px' }}
        />
      </Box>
  
      <Typography variant="h5" component="h2" gutterBottom sx={{ color: 'primary.dark' }}>
        Border Countries:
      </Typography>
      {Array.isArray(countryInfo?.borders) && countryInfo?.borders.length > 0 ? (
        <List sx={{ marginBottom: 4 }}>
          {countryInfo?.borders.map((border: string, index: number) => (
            <ListItem key={index} disablePadding>
              <Link
                href={{
                  pathname: `/country/${border.countryCode}`,
                  query: { name: border.commonName },
                }}
                underline="hover"
                sx={{ color: 'primary.main', '&:hover': { color: 'primary.light' } }}
              >
                <ListItemText primary={border.commonName} />
              </Link>
            </ListItem>
          ))}
        </List>
      ) : (
        <Typography>No border countries available.</Typography>
      )}
  
      <Typography variant="h5" component="h2" gutterBottom sx={{ marginTop: 4, color: 'secondary.main' }}>
        Population Data:
      </Typography>
      {Array.isArray(populationCounts) && populationCounts.length > 0 ? (
        <TableContainer component={Paper} sx={{ boxShadow: 3 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: 'primary.light' }}>
                <TableCell sx={{ fontWeight: 'bold', color: 'primary.contrastText' }}>Year</TableCell>
                <TableCell align="right" sx={{ fontWeight: 'bold', color: 'primary.contrastText' }}>
                  Population
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {populationCounts.map((data, index) => (
                <TableRow key={index} sx={{ '&:nth-of-type(odd)': { backgroundColor: 'background.paper' } }}>
                  <TableCell>{data.year}</TableCell>
                  <TableCell align="right">{data.value.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Typography>No population data available for this country.</Typography>
      )}
    </Box>
    </Box>
  );
};

export default CountryInfoPage;
