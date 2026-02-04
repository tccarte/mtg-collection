# Local Testing Guide

Test your application locally before deploying to ensure everything works correctly.

## Step 1: Start the Flask Backend

1. Open a terminal/command prompt

2. Navigate to the backend directory:
```bash
cd c:\xampp\htdocs\mtg_collection\backend
```

3. Install Python dependencies (first time only):
```bash
pip install -r requirements.txt
```

4. Start the Flask server:
```bash
python app.py
```

You should see:
```
 * Running on http://0.0.0.0:5000
```

**Keep this terminal open!**

## Step 2: Verify Backend is Working

Open a new browser tab and test these endpoints:

1. **Health Check**: [http://localhost:5000/](http://localhost:5000/)
   - Should show: `{"status":"ok","message":"MTG Collection API is running"}`

2. **Get All Cards**: [http://localhost:5000/api/cards](http://localhost:5000/api/cards)
   - Should show JSON array with 31 cards

3. **Get Stats**: [http://localhost:5000/api/stats](http://localhost:5000/api/stats)
   - Should show statistics

## Step 3: Start the Frontend

### Option A: Using XAMPP (Current Setup)

1. Make sure XAMPP is running
2. Open browser to: [http://localhost/mtg_collection/](http://localhost/mtg_collection/)

### Option B: Using Python SimpleHTTPServer

1. Open a **NEW** terminal (keep Flask running!)
2. Navigate to project root:
```bash
cd c:\xampp\htdocs\mtg_collection
```
3. Start simple server:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
4. Open: [http://localhost:8000/](http://localhost:8000/)

### Option C: Using Live Server (VS Code)

1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

## Step 4: Test All Features

### Test 1: View Cards (READ)
- [ ] Open the app
- [ ] Should see 31 cards in the List tab
- [ ] Check browser console for errors (F12)

### Test 2: Search & Filter
- [ ] Type "bolt" in search → should filter cards
- [ ] Select "R" (Red) in color filter → should show red cards
- [ ] Clear filters → all cards return

### Test 3: Add Card (CREATE)
- [ ] Click "Add New Card" button
- [ ] Fill in form:
  - Name: Test Card
  - Set: TST
  - Type: Creature
  - Mana Value: 3
  - Colors: G
  - Rarity: Common
  - Quantity: 1
  - Condition: NM
- [ ] Click "Save Card"
- [ ] Should see new card in list (32 total)

### Test 4: Edit Card (UPDATE)
- [ ] Click "Edit" on "Test Card"
- [ ] Change Quantity to 2
- [ ] Click "Save Card"
- [ ] Verify quantity updated

### Test 5: Delete Card (DELETE)
- [ ] Click "Delete" on "Test Card"
- [ ] Confirm deletion
- [ ] Card should be removed (31 total again)

### Test 6: Statistics
- [ ] Click "Stats" tab
- [ ] Should show:
  - Total Cards: 31
  - Average Mana Value: ~1.9
  - Top Color: Should display
  - Color distribution bars
  - Rarity breakdown

### Test 7: Data Persistence
- [ ] Add a new test card
- [ ] Check `backend/data.json` file
- [ ] Should see new card in JSON
- [ ] Refresh browser (F5)
- [ ] Card should still be there!

### Test 8: Error Handling
- [ ] Try to add card with empty name
- [ ] Should show validation error
- [ ] Try to add card with invalid mana value (e.g., -1 or 999)
- [ ] Should show error

## Step 5: Check Backend Data File

1. Open `backend/data.json` in a text editor
2. Verify:
   - [ ] File exists
   - [ ] Contains valid JSON
   - [ ] Has 31 cards (or 32 if you added test card)
   - [ ] Each card has all required fields

## Common Issues

### "Failed to load cards from server"

**Cause**: Backend not running or wrong URL

**Fix**:
1. Check terminal - is Flask running?
2. Verify `app.js` line 2: `const API_URL = "http://localhost:5000/api";`
3. Check browser console for CORS errors

### CORS Error in Console

**Cause**: Flask CORS not configured properly

**Fix**:
1. Check `backend/requirements.txt` includes `flask-cors`
2. Run `pip install flask-cors`
3. Verify `backend/app.py` has `from flask_cors import CORS` and `CORS(app)`
4. Restart Flask server

### Backend Shows "Module not found"

**Cause**: Dependencies not installed

**Fix**:
```bash
cd backend
pip install -r requirements.txt
```

### Port Already in Use

**Cause**: Port 5000 is being used by another app

**Fix**:
1. Close other Flask apps
2. Or change port in `backend/app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```
3. Update `app.js` API_URL to match new port

## Debugging Tips

### View Network Requests

1. Open Browser DevTools (F12)
2. Go to "Network" tab
3. Perform an action (add/edit/delete card)
4. See the API request:
   - Check URL
   - Check Status (should be 200 or 201)
   - Check Response data

### View Console Messages

1. Open Browser DevTools (F12)
2. Go to "Console" tab
3. Look for:
   - Red errors (fix these!)
   - API call logs
   - Error messages

### Test Backend Independently

Use curl or Postman:

```bash
# Windows (PowerShell)
Invoke-RestMethod -Uri http://localhost:5000/api/cards -Method GET

# Linux/Mac
curl http://localhost:5000/api/cards

# Create a card
curl -X POST http://localhost:5000/api/cards \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","set":"TST","typeLine":"Creature","manaValue":1,"colors":"R","rarity":"Common","quantity":1,"condition":"NM","notes":""}'
```

## Success Criteria

Before deploying, ensure:

- [x] Backend starts without errors
- [x] All 31 cards load in frontend
- [x] Can add new cards
- [x] Can edit existing cards
- [x] Can delete cards
- [x] Statistics display correctly
- [x] Data persists in data.json
- [x] No console errors
- [x] Search and filters work

Once everything works locally, you're ready to deploy!
