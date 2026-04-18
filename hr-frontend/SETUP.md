# Quick Start Guide - HR Recruitment Agent Frontend

## ⚡ 5-Minute Setup

### Step 1: Ensure Backend is Running

First, make sure your FastAPI backend is running:

```bash
cd c:\Users\Sowmya\Desktop\hackathon\hr-ai-agent
python -m uvicorn main:app --reload
```

You should see:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
```

### Step 2: Install Node.js (if not already installed)

Download from https://nodejs.org/ (LTS version recommended)

Verify installation:
```bash
node --version
npm --version
```

### Step 3: Install Frontend Dependencies

```bash
cd c:\Users\Sowmya\Desktop\hackathon\hr-frontend
npm install
```

This will download and install all required packages (~300MB)

### Step 4: Start Development Server

```bash
npm run dev
```

You should see:
```
VITE v5.0.0  ready in 234 ms

➜  Local:   http://127.0.0.1:3000/
```

The browser will automatically open at `http://localhost:3000`

---

## 🎯 First Test

### Test the Complete Flow:

1. **Landing Page** (http://localhost:3000)
   - Click "Start Screening"

2. **Resume Upload** (/resume-upload)
   - Name: `John Doe`
   - Email: `john@example.com`
   - Role: `backend`
   - Resume: Paste a sample resume with relevant keywords
   - Click "Process Resume"

3. **Interview** (/interview/:id)
   - Answer all questions
   - Click "Submit Interview"

4. **HR Screening** (/hr-screening/:id)
   - Fill in availability
   - Select notice period
   - Click "Continue to Scheduling"

5. **Scheduling** (/scheduling/:id)
   - Enter preferred time
   - Click "Schedule Interview"
   - Get meeting link

6. **Dashboard** (/dashboard)
   - View candidate table
   - Check scores and status

7. **Chatbot** (/chatbot)
   - Ask "Show all candidates"
   - Get instant response

---

## 📁 Project Structure

```
hr-frontend/
├── src/
│   ├── pages/           # All page components
│   ├── components/      # Reusable components
│   ├── api/             # API client
│   ├── config/          # Configuration
│   ├── App.jsx          # Main app
│   ├── main.jsx         # Entry point
│   └── index.css        # Styles
├── index.html           # HTML template
├── package.json         # Dependencies
└── vite.config.js       # Vite config
```

---

## 🛠️ Useful Commands

### Development
```bash
npm run dev              # Start dev server (http://localhost:3000)
npm run build           # Build for production
npm run preview         # Preview production build
```

### Troubleshooting
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install

# Check for issues
npm list

# Update packages
npm update
```

---

## 🔧 Configuration

### Change API URL

If your backend is running on a different URL, edit `src/config/config.js`:

```javascript
export const API_BASE_URL = 'http://your-backend-url:8000'
```

### Change Frontend Port

Edit `vite.config.js`:

```javascript
server: {
  port: 3001,  // Change port here
  open: true,
}
```

---

## 🌐 Access Points

Once running:

- **Frontend**: http://localhost:3000
- **Backend API**: http://127.0.0.1:8000
- **Swagger UI**: http://127.0.0.1:8000/docs
- **ReDoc**: http://127.0.0.1:8000/redoc

---

## 🐛 Common Issues

### Issue: "Port 3000 already in use"
```bash
# Solution: Change port in vite.config.js or kill process using port 3000
# Windows: netstat -ano | findstr :3000
# Linux/Mac: lsof -i :3000
```

### Issue: "Cannot connect to backend API"
```bash
# Check:
1. Backend is running at http://127.0.0.1:8000
2. No CORS errors in browser console
3. API URL in src/config/config.js is correct
```

### Issue: "npm install fails"
```bash
# Try:
npm cache clean --force
npm install
```

### Issue: "Page shows blank"
```bash
# Check:
1. Browser console for errors (F12)
2. Backend is running
3. Network tab to see API calls
```

---

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

Creates optimized files in `dist/` folder

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Connect GitHub to Vercel
3. Vercel auto-deploys on push

### Deploy to Netlify
```bash
npm run build
# Drag & drop 'dist' folder to Netlify
```

---

## 📚 Learning Resources

- **React**: https://react.dev
- **Vite**: https://vitejs.dev
- **Tailwind**: https://tailwindcss.com
- **React Router**: https://reactrouter.com
- **Axios**: https://axios-http.com

---

## ✅ Checklist Before Running

- [ ] Node.js installed (v18+)
- [ ] Backend running at http://127.0.0.1:8000
- [ ] In `hr-frontend` directory
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Browser opens at http://localhost:3000
- [ ] No console errors in DevTools

---

## 🎉 You're Ready!

Your HR Recruitment Agent frontend is now running. Start processing candidates and enjoy the beautiful UI!

For issues or questions, check the README.md or test the backend API directly with Swagger UI.

**Happy recruiting! 🚀**
