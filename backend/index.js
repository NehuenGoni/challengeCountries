const express = require('express');
const axios = require('axios');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();
const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Backend is running!');
});

app.get('/api/countries', async (req, res) => {
    try {
      const response = await axios.get('https://date.nager.at/api/v3/AvailableCountries');
      res.json(response.data);
    } catch (error) {
      console.error('Error fetching countries:', error.message);
      res.status(500).json({ error: 'Failed to fetch countries' });
    }
});

app.get('/api/country-info/:countryCode', async (req, res) => {
    const { countryCode } = req.params;
  
    try {
      const bordersResponse = await axios.get(`https://date.nager.at/api/v3/CountryInfo/${countryCode}`);
      const borders = bordersResponse.data.borders || [];
  
      const populationResponse = await axios.get(`https://countriesnow.space/api/v0.1/countries/population`, {
        params: {
          country: countryCode,
        },
      });
      const populationData = populationResponse.data.data || [];
  
      const flagResponse = await axios.get('https://countriesnow.space/api/v0.1/countries/flag/images', {
        params: {
          country: countryCode,
        },
      });
      const flagUrl = flagResponse.data || '';
  

      res.json({
        countryCode,
        borders,
        populationData,
        flagUrl,
      });
    } catch (error) {
      console.error(`Error fetching country info for ${countryCode}:`, error.message);
      res.status(500).json({ error: `Failed to fetch information for ${countryCode}` });
    }
  });

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
