const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Path to pins data
const pinsFile = path.join(__dirname, 'public', 'pins.json');

// Initialize pins.json if it doesn't exist
if (!fs.existsSync(pinsFile)) {
  fs.writeFileSync(pinsFile, JSON.stringify([]));
}

// Get all pins
app.get('/api/pins', (req, res) => {
  try {
    const pins = JSON.parse(fs.readFileSync(pinsFile, 'utf8'));
    res.json(pins);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read pins' });
  }
});

// Add new pin
app.post('/api/pins', (req, res) => {
  try {
    const { lat, lng, name, message, color } = req.body;
    
    // Validate required fields
    if (lat === undefined || lng === undefined) {
      return res.status(400).json({ error: 'Latitude and longitude are required' });
    }

    const pins = JSON.parse(fs.readFileSync(pinsFile, 'utf8'));
    
    const newPin = {
      id: Date.now().toString(),
      lat: parseFloat(lat),
      lng: parseFloat(lng),
      name: name || 'Anonymous',
      message: message || '',
      color: color || '#ff4757', // Default to red if no color provided
      timestamp: new Date().toISOString()
    };

    pins.push(newPin);
    fs.writeFileSync(pinsFile, JSON.stringify(pins, null, 2));
    
    res.json(newPin);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add pin' });
  }
});

app.listen(PORT, () => {
  console.log(`Pinboard server running on http://localhost:${PORT}`);
});
