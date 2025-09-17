# Portfolio Pinboard

An interactive world map pinboard for portfolio websites where visitors can add their location pins.

## Features

- 🌍 Interactive world map
- 📍 Click to add pins anywhere
- 👤 Optional name and message
- 🔒 Anonymous option available
- 📱 Mobile responsive
- ⚡ Real-time updates
- 🎨 Beautiful, modern design

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Visit `http://localhost:3000`

## Integration into Your Portfolio

### Option 1: Embed as iframe
```html
<iframe 
    src="http://your-pinboard-url.com" 
    width="100%" 
    height="600px" 
    frameborder="0">
</iframe>
```

### Option 2: Direct integration
Copy the HTML, CSS, and JS files into your portfolio and update the API endpoints.

## API Endpoints

- `GET /api/pins` - Get all pins
- `POST /api/pins` - Add new pin

## Customization

- Edit `style.css` to match your portfolio's design
- Modify colors, fonts, and layout as needed
- Add your own map tiles or styling

## Deployment

Deploy to any Node.js hosting service:
- Heroku
- Vercel
- Netlify
- Railway
- DigitalOcean

## License

MIT License - feel free to use in your projects!
