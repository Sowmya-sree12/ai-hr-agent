# HR Recruitment Agent - Frontend

A modern, responsive React/Vite frontend for an AI-powered HR recruitment system. Built with Tailwind CSS and Axios for seamless API integration.

## Features

- ✨ **Modern SaaS-style UI** with glassmorphism and smooth animations
- 📱 **Fully Responsive** - Works on desktop, tablet, and mobile
- 🎯 **Complete Recruitment Pipeline**:
  - Resume Upload & ATS Screening
  - Technical Interview Questions
  - HR Screening
  - Interview Scheduling
  - Real-time Dashboard
  - AI Chatbot for candidate queries
- 🚀 **Fast Performance** - Built with Vite
- 🎨 **Beautiful Design** - Tailwind CSS with custom animations

## Project Structure

```
hr-frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Navigation component
│   │   └── UIComponents.jsx        # Reusable UI components
│   ├── pages/
│   │   ├── LandingPage.jsx         # Hero & Features
│   │   ├── ResumeUploadPage.jsx    # Resume submission
│   │   ├── InterviewPage.jsx       # Technical interview
│   │   ├── HRScreeningPage.jsx     # HR screening form
│   │   ├── SchedulingPage.jsx      # Meeting scheduling
│   │   ├── DashboardPage.jsx       # Candidate dashboard
│   │   └── ChatbotPage.jsx         # AI chatbot interface
│   ├── api/
│   │   └── apiClient.js            # Axios API client
│   ├── config/
│   │   └── config.js               # API configuration
│   ├── App.jsx                      # Main app component
│   ├── main.jsx                     # Entry point
│   └── index.css                    # Tailwind styles
├── index.html                       # HTML template
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── .gitignore
```

## Installation

### Prerequisites

- Node.js 18+ (with npm)
- Backend API running at `http://127.0.0.1:8000`

### Steps

1. **Navigate to the frontend directory:**
```bash
cd c:\Users\Sowmya\Desktop\hackathon\hr-frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

The app will automatically open at `http://localhost:3000`

## Available Scripts

### Development
```bash
npm run dev          # Start Vite dev server with hot reload
```

### Production Build
```bash
npm run build        # Build for production
npm run preview      # Preview production build locally
```

### Linting
```bash
npm run lint         # Run ESLint (optional)
```

## API Integration

The frontend connects to the backend API at `http://127.0.0.1:8000`

### Configured Endpoints:
- `POST /ats/ingest` - Resume screening
- `GET /dashboard/candidates` - Get all candidates
- `GET /interview/questions/{id}` - Get interview questions
- `POST /interview/submit/{id}` - Submit interview answers
- `GET /hr/questions/{id}` - Get HR questions
- `POST /hr/screening/{id}` - Submit HR screening
- `POST /schedule/{id}` - Schedule interview
- `POST /chatbot/query` - Send chatbot query

All API calls are handled through `src/api/apiClient.js`

## Usage

### 1. Landing Page
- View features and benefits
- Start the recruitment process
- Access dashboard and chatbot

### 2. Resume Upload
- Submit candidate information
- Upload/paste resume
- View ATS score and status

### 3. Technical Interview
- Answer role-specific questions
- Navigate between questions
- See real-time progress

### 4. HR Screening
- Provide availability
- Set notice period
- Share additional information

### 5. Scheduling
- Choose meeting time
- Receive meeting link
- Get confirmation

### 6. Dashboard
- View all candidates
- Filter by status
- See scores and stages
- Track pipeline metrics

### 7. Chatbot
- Ask about candidates
- Query interview progress
- Get instant responses

## Customization

### Change API URL
Edit `src/config/config.js`:
```javascript
export const API_BASE_URL = 'http://your-api-url:8000'
```

### Modify Colors
Edit `tailwind.config.js` to change the color theme:
```javascript
colors: {
  primary: '#your-color',
  secondary: '#your-color',
}
```

### Add New Pages
1. Create `src/pages/YourPage.jsx`
2. Add route in `src/App.jsx`
3. Link in `src/components/Navbar.jsx`

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- **Vite** - Lightning-fast development and builds
- **Code Splitting** - Automatic route-based code splitting
- **Tailwind** - Optimized CSS (production: ~30KB gzipped)
- **Image Optimization** - Uses SVG icons (lucide-react)

## Troubleshooting

### Port Already in Use
Change port in `vite.config.js`:
```javascript
server: {
  port: 3001,  // or any available port
}
```

### API Connection Issues
1. Ensure backend is running at `http://127.0.0.1:8000`
2. Check CORS is enabled on backend
3. Verify API endpoints in `src/config/config.js`

### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

## Dependencies

### Core
- **React** - UI library
- **React Router** - Navigation
- **Vite** - Build tool
- **Axios** - HTTP client

### Styling
- **Tailwind CSS** - Utility-first CSS
- **PostCSS** - CSS processing
- **Autoprefixer** - Browser compatibility

### UI
- **lucide-react** - Icon library

## Contributing

To add new features:

1. Create a feature branch
2. Follow the existing code structure
3. Test thoroughly
4. Ensure responsive design
5. Submit a pull request

## License

MIT

## Support

For issues or questions:
- Check the troubleshooting section
- Review API documentation
- Test with Swagger UI at `http://127.0.0.1:8000/docs`

---

**Made with ❤️ for modern recruitment**
