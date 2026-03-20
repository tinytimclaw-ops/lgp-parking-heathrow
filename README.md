# LGP Heathrow-Style Parking Landing Page

Heathrow-inspired LGP parking page with live departures board showing real-time flight information.

## Features

- Heathrow airport design aesthetic (translated to LGP orange branding)
- Live departures board with real flight data
- Professional quick links navigation
- Responsive parking search form
- LGP search URL integration

## Live Flight Data Setup

The departures board can display **real Heathrow flight data** using the AviationStack API.

### Getting an API Key (Free)

1. Sign up at [aviationstack.com](https://aviationstack.com/)
2. Free plan includes 100 API calls/month
3. Copy your API key from the dashboard

### Configuring the API Key

Edit `script.js` and set your API key:

```javascript
const AVIATIONSTACK_API_KEY = 'your_api_key_here';
```

### How It Works

- **With API key**: Fetches real Heathrow departures every 2 minutes
- **Without API key**: Falls back to demo data (simulated flights)
- **On API error**: Automatically falls back to demo data

The page works perfectly fine without an API key - it will just show simulated departure data instead of real flights.

### API Details

- **Endpoint**: `https://api.aviationstack.com/v1/flights`
- **Parameters**:
  - `dep_iata=LHR` (Heathrow departures)
  - `flight_status=scheduled,active` (upcoming flights)
  - `limit=12` (show 12 flights)
- **Updates**: Every 2 minutes (stays within free tier limits)

## Deployment

This page is deployed on GitHub Pages:

**Live URL**: https://tinytimclaw-ops.github.io/lgp-parking-heathrow/

## Customization

- **Colors**: LGP orange (#c74c28) throughout
- **Font**: Ubuntu font family
- **Search URL**: Follows LGP domain resolution (www → app)
- **Default airport**: Hardcoded to LHR (Heathrow)
