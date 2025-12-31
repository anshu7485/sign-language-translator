# Development Setup Guide

## 🛠️ Complete Installation & Setup

### Prerequisites Checklist
Before starting, ensure you have:
- [ ] Node.js 16+ installed (`node --version`)
- [ ] npm or yarn installed (`npm --version`)
- [ ] Git installed (optional, for version control)
- [ ] Modern web browser (Chrome 90+, Edge 90+, or Safari 14+)
- [ ] Working webcam
- [ ] Working microphone
- [ ] At least 500MB free disk space

---

## 📦 Initial Setup

### 1. Navigate to Project Directory
```bash
cd "c:\Users\kumar\Downloads\sign language using node\frontend"
```

### 2. Install Dependencies
```bash
npm install
```

This will install:
- React 19.1 & React DOM
- TypeScript 5.8
- TensorFlow.js
- MediaPipe Hands
- React Webcam
- React Router DOM v7
- Lucide React (icons)
- Tailwind CSS
- Vite (build tool)

**Installation Time**: ~2-3 minutes
**Package Size**: ~350MB

### 3. Verify Installation
```bash
npm list --depth=0
```

Should show all packages without errors.

---

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```

This will:
- Start Vite development server
- Enable Hot Module Replacement (HMR)
- Open at `http://localhost:5173`
- Watch for file changes
- Show build errors in console

**Startup Time**: 5-10 seconds

### Production Build
```bash
npm run build
```

Creates optimized production build in `dist/` folder.

### Preview Production Build
```bash
npm run preview
```

Preview the production build locally.

---

## 📁 Project Structure Explained

```
frontend/
│
├── public/                          # Static assets
│   └── Dataset_sample/              # ASL training images
│       ├── A-samples/               # 100 images for letter A
│       ├── B-samples/               # 100 images for letter B
│       ├── ... (all letters)
│       ├── 0/                       # 1500 images for number 0
│       └── ... (all numbers)
│
├── src/                             # Source code
│   ├── components/                  # Reusable components
│   │   ├── Navigation.tsx           # Top navigation bar
│   │   └── SignModal.tsx            # Sign detail modal
│   │
│   ├── data/                        # Data files
│   │   └── signLanguageData.ts      # ASL signs information
│   │
│   ├── pages/                       # Page components
│   │   ├── Home.tsx                 # Landing page
│   │   ├── SignToText.tsx           # Webcam sign recognition
│   │   ├── SpeechToSign.tsx         # Voice to sign conversion
│   │   └── LearningMode.tsx         # Interactive learning
│   │
│   ├── utils/                       # Utility functions
│   │   └── mlModel.ts               # TensorFlow model utilities
│   │
│   ├── App.tsx                      # Main app with routing
│   ├── main.tsx                     # Entry point
│   ├── index.css                    # Global styles
│   └── vite-env.d.ts                # TypeScript declarations
│
├── index.html                       # HTML entry point
├── package.json                     # Dependencies & scripts
├── tsconfig.json                    # TypeScript config
├── tailwind.config.js               # Tailwind CSS config
├── vite.config.ts                   # Vite configuration
├── PROJECT_README.md                # Project documentation
└── USER_GUIDE.md                    # User manual
```

---

## 🎨 Key Files Explained

### App.tsx
Main application component with React Router setup.
```typescript
- BrowserRouter for routing
- Navigation component (always visible)
- Routes for all pages
```

### Navigation.tsx
Responsive navigation bar with:
- Logo and branding
- Desktop menu (hidden on mobile)
- Mobile hamburger menu
- Active route highlighting

### SignModal.tsx
Modal popup for Learning Mode:
- Image carousel with 5+ examples
- Keyboard navigation support
- Step-by-step instructions
- Next/Previous navigation

### signLanguageData.ts
Data structure containing:
- 24 alphabet signs (A-Y, no J)
- 10 number signs (0-9)
- Descriptions, steps, tips, examples
- Image paths for each sign

### mlModel.ts
Machine learning utilities:
- TensorFlow.js model definition
- Training functions
- Prediction functions
- Data preprocessing
- Normalization utilities

---

## 🧪 Testing the Application

### Manual Testing Checklist

#### Home Page
- [ ] All feature cards clickable
- [ ] Navigation links work
- [ ] Responsive on mobile
- [ ] Images load correctly

#### Sign to Text Mode
- [ ] Webcam starts successfully
- [ ] Hand landmarks detected
- [ ] Green skeleton overlay visible
- [ ] Recording works
- [ ] Download video works
- [ ] Text recognition displays

#### Speech to Sign Mode
- [ ] Microphone permission requested
- [ ] Speech recognition works
- [ ] Language switching works
- [ ] Manual input works
- [ ] Sign images display
- [ ] Text-to-speech works

#### Learning Mode
- [ ] Alphabet cards load
- [ ] Number cards load
- [ ] Tab switching works
- [ ] Modal opens on click
- [ ] Images load in modal
- [ ] Navigation works
- [ ] Keyboard shortcuts work

---

## 🐛 Common Development Issues

### Issue: Port Already in Use
```
Error: Port 5173 is already in use
```
**Solution:**
```bash
# Kill process on port 5173
netstat -ano | findstr :5173
taskkill /PID <process_id> /F

# Or use different port
npm run dev -- --port 3000
```

### Issue: Module Not Found
```
Error: Cannot find module '@mediapipe/hands'
```
**Solution:**
```bash
npm install @mediapipe/hands --force
```

### Issue: TypeScript Errors
```
Error: 'X' is a type and must be imported using type-only import
```
**Solution:**
Use `import type`:
```typescript
import type { Results } from '@mediapipe/hands';
```

### Issue: Tailwind Classes Not Working
**Solution:**
```bash
# Rebuild Tailwind
npm run build
# Or restart dev server
```

---

## 🔧 Configuration Files

### vite.config.ts
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
})
```

### tailwind.config.js
```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### tsconfig.json
Key settings:
- `target: "ES2020"`
- `module: "ESNext"`
- `jsx: "react-jsx"`
- `strict: true`

---

## 📊 Performance Optimization

### Development Tips
1. **Use React DevTools**: Install browser extension
2. **Monitor Console**: Check for warnings/errors
3. **Profile Performance**: Use browser's Performance tab
4. **Check Bundle Size**: Run `npm run build` and check `dist/`

### Production Optimization
```bash
# Build with detailed analysis
npm run build -- --mode production

# Preview production build
npm run preview
```

### Bundle Size Tips
- Lazy load pages with React.lazy()
- Optimize images in Dataset_sample
- Use dynamic imports for heavy libraries
- Enable tree shaking in Vite

---

## 🔐 Environment Variables

Create `.env` file in root:
```env
VITE_APP_TITLE=Sign Language Translator
VITE_API_URL=http://localhost:3000
```

Access in code:
```typescript
const title = import.meta.env.VITE_APP_TITLE;
```

---

## 📚 Adding New Features

### Add New Page
1. Create file in `src/pages/NewPage.tsx`
2. Add route in `App.tsx`:
```typescript
<Route path="/new-page" element={<NewPage />} />
```
3. Add nav link in `Navigation.tsx`

### Add New Sign
1. Add images to `public/Dataset_sample/NEW-samples/`
2. Add data in `signLanguageData.ts`:
```typescript
{
  id: 'NEW',
  title: 'ASL Letter - NEW',
  category: 'alphabet',
  image: '/Dataset_sample/NEW-samples/0.jpg',
  description: '...',
  steps: [...],
  tips: '...',
  examples: [...]
}
```

### Add New Component
1. Create `src/components/NewComponent.tsx`
2. Export component
3. Import where needed

---

## 🧹 Code Quality

### Linting
```bash
npm run lint
```

### Format Code
Install Prettier:
```bash
npm install -D prettier
```

Create `.prettierrc`:
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2
}
```

---

## 📦 Deployment

### Build for Production
```bash
npm run build
```

Output in `dist/` folder.

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages
1. Install gh-pages:
```bash
npm install -D gh-pages
```

2. Add to package.json:
```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```

3. Deploy:
```bash
npm run deploy
```

---

## 🔄 Git Workflow

### Initial Setup
```bash
git init
git add .
git commit -m "Initial commit: Sign Language Translator"
```

### Create .gitignore
```
node_modules/
dist/
.env
.DS_Store
*.log
```

### Push to GitHub
```bash
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```

---

## 📈 Monitoring & Analytics

### Add Google Analytics
1. Get tracking ID from Google Analytics
2. Add to `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
```

### Performance Monitoring
Use Lighthouse in Chrome DevTools:
1. Open DevTools
2. Go to Lighthouse tab
3. Click "Generate report"

---

## 🎓 Learning Resources

### React
- [React Docs](https://react.dev/)
- [React Router](https://reactrouter.com/)

### TensorFlow.js
- [TensorFlow.js Guide](https://www.tensorflow.org/js)
- [MediaPipe Hands](https://google.github.io/mediapipe/solutions/hands)

### Tailwind CSS
- [Tailwind Docs](https://tailwindcss.com/docs)

---

## 🆘 Getting Help

### Debug Mode
Add to `vite.config.ts`:
```typescript
export default defineConfig({
  define: {
    'process.env.DEBUG': true
  }
})
```

### Check Console
Open browser DevTools (F12) and check:
- Console tab for errors
- Network tab for failed requests
- Application tab for storage

### Common Commands
```bash
# Clear cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Update dependencies
npm update

# Check outdated packages
npm outdated
```

---

## ✅ Deployment Checklist

Before deploying:
- [ ] Run `npm run build` successfully
- [ ] Test production build with `npm run preview`
- [ ] Check all pages work correctly
- [ ] Test on different browsers
- [ ] Test on mobile devices
- [ ] Verify all images load
- [ ] Test webcam and microphone
- [ ] Check console for errors
- [ ] Optimize images if needed
- [ ] Update README with deployment URL

---

**Happy Coding! 🚀**

For issues or questions, check the USER_GUIDE.md or PROJECT_README.md
