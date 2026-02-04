# Deployment Guide

Complete guide to deploy your MTG Collection Manager with Flask backend on Render and frontend on Netlify.

## Architecture

```
Frontend (Netlify)  <---->  Backend (Render)  <---->  data.json
   HTML/CSS/JS              Flask REST API           File Storage
```

## Part 1: Deploy Backend to Render

### Prerequisites
- Git installed
- GitHub/GitLab account
- Render account (free)

### Steps

1. **Initialize Git Repository** (if not already done):
```bash
cd c:\xampp\htdocs\mtg_collection
git init
git add backend/
git commit -m "Add Flask backend"
```

2. **Push to GitHub**:
```bash
# Create a new repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/mtg-collection.git
git branch -M main
git push -u origin main
```

3. **Deploy on Render**:
   - Go to [https://render.com](https://render.com)
   - Sign up or login
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Root Directory**: `backend`
     - **Environment**: Python 3
     - **Build Command**: `pip install -r requirements.txt`
     - **Start Command**: `gunicorn app:app`
   - Click "Create Web Service"

4. **Wait for deployment** (2-3 minutes)

5. **Copy your backend URL**:
   ```
   https://mtg-collection-backend.onrender.com
   ```
   (Your actual URL will be different)

6. **Test the backend**:
   - Visit `https://YOUR-APP.onrender.com/api/cards`
   - You should see JSON with 31 cards

## Part 2: Update Frontend Configuration

1. **Update API URL** in `app.js`:

Open `app.js` and change line 2:

```javascript
// OLD:
const API_URL = "http://localhost:5000/api";

// NEW (replace with YOUR Render URL):
const API_URL = "https://YOUR-APP.onrender.com/api";
```

2. **Commit the change**:
```bash
git add app.js
git commit -m "Update API URL for production"
git push
```

## Part 3: Deploy Frontend to Netlify

### Option A: Drag & Drop (Easiest)

1. Create a new folder for frontend files:
```bash
mkdir deploy
cp index.html deploy/
cp app.js deploy/
cp style.css deploy/
```

2. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)

3. Drag the `deploy` folder into the drop zone

4. Your site will be live immediately with a URL like:
   ```
   https://random-name-123.netlify.app
   ```

### Option B: Git Deployment (Recommended)

1. Go to [https://netlify.com](https://netlify.com) and login

2. Click "Add new site" → "Import an existing project"

3. Connect your Git provider (GitHub)

4. Select your repository

5. Configure build settings:
   - **Build command**: (leave empty)
   - **Publish directory**: `.` (root)
   - **Include files**: Only `index.html`, `app.js`, `style.css`

6. Click "Deploy site"

7. Your site will be live at:
   ```
   https://your-site.netlify.app
   ```

### Option C: Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Login:
```bash
netlify login
```

3. Deploy:
```bash
cd c:\xampp\htdocs\mtg_collection
netlify deploy --dir=. --prod
```

4. Select files to include: `index.html`, `app.js`, `style.css`

## Part 4: Testing

### Test in Incognito/Private Window

**Important**: Your project requirements state it must work in incognito mode.

1. Open an incognito/private browser window

2. Visit your Netlify URL: `https://your-site.netlify.app`

3. Test all features:
   - ✅ View all cards (List tab)
   - ✅ Search and filter cards
   - ✅ Add a new card (Form tab)
   - ✅ Edit existing card
   - ✅ Delete a card
   - ✅ View statistics (Stats tab)

4. Refresh the page - data should persist!

5. Open on a different device - data should be shared!

## Part 5: Verification Checklist

Before submitting:

- [ ] Backend deployed on Render and accessible
- [ ] Backend has 30+ cards in data.json
- [ ] Frontend deployed on Netlify
- [ ] Frontend correctly points to Render backend URL
- [ ] All CRUD operations work (Create, Read, Update, Delete)
- [ ] Statistics display correctly
- [ ] Data persists across browser refreshes
- [ ] Works in incognito/private mode
- [ ] Works on different devices
- [ ] No console errors

## Troubleshooting

### CORS Errors
**Symptom**: "Access-Control-Allow-Origin" error in console

**Solution**: Verify flask-cors is installed and CORS is enabled in backend/app.py

### Backend "Not Found" Error
**Symptom**: 404 errors when calling API

**Solution**:
1. Check the API_URL in app.js matches your Render URL exactly
2. Verify backend is running on Render dashboard
3. Test backend directly: `https://YOUR-APP.onrender.com/api/cards`

### Backend Sleeping (Render Free Tier)
**Symptom**: First request takes 30-60 seconds

**Solution**: This is normal on Render's free tier. The app sleeps after 15 minutes of inactivity. Just wait for it to wake up.

### Data Not Persisting
**Symptom**: Data resets after refresh

**Solution**:
1. Verify API_URL is correct in app.js
2. Check browser console for error messages
3. Verify backend is actually being called (Network tab in DevTools)
4. Test backend directly to ensure data.json is working

### Netlify Deploy Not Updating
**Symptom**: Changes don't appear on Netlify

**Solution**:
1. Clear browser cache
2. In Netlify dashboard: Deploys → Trigger deploy → Clear cache and deploy

## URLs to Submit

After deployment, you'll have:

1. **Backend URL**: `https://YOUR-APP.onrender.com`
2. **Frontend URL**: `https://YOUR-SITE.netlify.app`

Submit the **Frontend URL** for grading - it will automatically connect to your backend!

## Cost

Both services are FREE:
- Render: Free tier for web services
- Netlify: Free tier for static sites

No credit card required!
