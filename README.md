# MTG Collection Manager

A cloud-hosted web application for managing Magic: The Gathering card collections.

## Architecture

**Frontend**: HTML, CSS, Vanilla JavaScript (deployed on Netlify)
**Backend**: Python Flask REST API (deployed on Render)
**Data Storage**: JSON file persistence on server

## Features

- Add, edit, and delete MTG cards
- Search and filter by name, set, type, rarity, and color
- View collection statistics:
  - Total cards
  - Average mana value
  - Color distribution
  - Rarity breakdown
- Server-side data persistence (not localStorage)
- Works across devices and browsers

## Project Structure

```
mtg_collection/
├── index.html              # Main HTML page
├── style.css               # Styles
├── app.js                  # Frontend JavaScript (uses Fetch API)
├── backend/
│   ├── app.py             # Flask REST API
│   ├── data.json          # Card data (31 seeded cards)
│   ├── requirements.txt   # Python dependencies
│   └── README.md          # Backend documentation
├── DEPLOYMENT.md          # Complete deployment guide
└── LOCAL_TESTING.md       # Local testing instructions
```

## Quick Start

### 1. Local Development

**Start Backend**:
```bash
cd backend
pip install -r requirements.txt
python app.py
```

**Open Frontend**:
- Via XAMPP: `http://localhost/mtg_collection/`
- Or any HTTP server on port 8000+

See [LOCAL_TESTING.md](LOCAL_TESTING.md) for detailed instructions.

### 2. Deploy to Production

Follow [DEPLOYMENT.md](DEPLOYMENT.md) for step-by-step deployment instructions:

1. Deploy Flask backend to Render
2. Update `app.js` with production API URL
3. Deploy frontend to Netlify
4. Test in incognito mode

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cards` | Get all cards |
| GET | `/api/cards/:id` | Get specific card |
| POST | `/api/cards` | Create new card |
| PUT | `/api/cards/:id` | Update card |
| DELETE | `/api/cards/:id` | Delete card |
| GET | `/api/stats` | Get collection statistics |

## Technologies

**Frontend**:
- HTML5
- CSS3 (CSS Variables, Flexbox, Grid)
- Vanilla JavaScript (ES6+, Fetch API)

**Backend**:
- Python 3.8+
- Flask (web framework)
- flask-cors (CORS support)
- gunicorn (production server)

**Deployment**:
- Netlify (frontend hosting)
- Render (backend hosting)

## Requirements Met

- ✅ Client/server architecture
- ✅ Flask backend
- ✅ JSON file storage (no SQL database)
- ✅ 30+ initial records (31 MTG cards)
- ✅ All CRUD operations through backend
- ✅ Data persists across devices
- ✅ Works in incognito/private mode
- ✅ Deployed on Netlify (frontend)

## Card Data Model

```json
{
  "id": 1,
  "name": "Lightning Bolt",
  "set": "M11",
  "typeLine": "Instant",
  "manaValue": 1,
  "colors": "R",
  "rarity": "Common",
  "quantity": 2,
  "condition": "NM",
  "notes": "",
  "dateAdded": "2026-02-04T00:00:00"
}
```

## Configuration

Update the API URL in [app.js:2](app.js#L2) when deploying:

```javascript
// Development
const API_URL = "http://localhost:5000/api";

// Production (replace with your Render URL)
const API_URL = "https://your-app.onrender.com/api";
```

## Testing

See [LOCAL_TESTING.md](LOCAL_TESTING.md) for comprehensive testing guide covering:
- Local setup
- All CRUD operations
- Search and filtering
- Statistics
- Data persistence
- Error handling
- Debugging tips

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for complete deployment instructions including:
- Backend deployment to Render
- Frontend deployment to Netlify
- Configuration updates
- Troubleshooting common issues

## License

Educational project for web development coursework.
