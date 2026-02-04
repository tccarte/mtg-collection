# MTG Collection Backend

Flask backend for the MTG Collection Manager. Provides REST API endpoints for CRUD operations on Magic: The Gathering cards.

## Features

- RESTful API with JSON responses
- File-based data persistence (data.json)
- CORS enabled for frontend integration
- 30+ seeded MTG cards

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| GET | `/api/cards` | Get all cards |
| GET | `/api/cards/:id` | Get specific card |
| POST | `/api/cards` | Create new card |
| PUT | `/api/cards/:id` | Update card |
| DELETE | `/api/cards/:id` | Delete card |
| GET | `/api/stats` | Get collection statistics |

## Local Development

### Prerequisites

- Python 3.8 or higher
- pip

### Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment (recommended):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run the server:
```bash
python app.py
```

The server will start on `http://localhost:5000`

## Deployment to Render

### Step 1: Prepare for Deployment

1. Make sure all files are in the `backend` directory
2. Ensure `data.json` has 30+ cards
3. Commit your code to Git

### Step 2: Deploy on Render

1. Go to [https://render.com](https://render.com) and sign up/login
2. Click "New +" → "Web Service"
3. Connect your Git repository
4. Configure the service:
   - **Name**: `mtg-collection-backend` (or your choice)
   - **Root Directory**: `backend`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`
   - **Instance Type**: `Free`

5. Click "Create Web Service"

### Step 3: Get Your Backend URL

Once deployed, Render will provide a URL like:
```
https://mtg-collection-backend.onrender.com
```

**Important**: Copy this URL - you'll need it for the frontend!

## Data Persistence

- All data is stored in `data.json` in the backend directory
- The file persists across server restarts on Render's free tier
- Initial seed data includes 31 MTG cards

## Testing the API

### Using curl:

```bash
# Get all cards
curl https://your-app.onrender.com/api/cards

# Create a card
curl -X POST https://your-app.onrender.com/api/cards \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Card","set":"TST","typeLine":"Creature","manaValue":3,"colors":"R","rarity":"Common","quantity":1,"condition":"NM","notes":""}'

# Get stats
curl https://your-app.onrender.com/api/stats
```

### Using browser:

Simply visit:
- `https://your-app.onrender.com/` (health check)
- `https://your-app.onrender.com/api/cards` (view all cards)
- `https://your-app.onrender.com/api/stats` (view stats)

## Troubleshooting

**CORS errors**: Make sure `flask-cors` is installed and CORS is enabled in app.py

**404 errors**: Check that your routes are correctly defined with `/api` prefix

**Data not persisting**: Verify `data.json` exists in the backend directory on Render

**Render app sleeping**: Free tier apps sleep after inactivity. First request may take 30-60 seconds to wake up.
