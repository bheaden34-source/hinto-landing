# Hinto Health Landing Page

Clinical infrastructure for financial toxicity in oncology.

## Tech Stack

- Pure HTML/CSS/JavaScript (no build step required)
- Google Fonts (Inter)
- Vanilla JS for interactions
- Vercel-ready deployment

## Local Development

1. Clone this repository
2. Open `index.html` in your browser
3. Or use a local server:
   ```bash
   python -m http.server 8000
   # Navigate to http://localhost:8000
   ```

## Deployment to Vercel

### Option 1: GitHub → Vercel (Recommended)

1. Push this code to your GitHub repository:
   ```bash
   cd C:\Development\hinto
   git init
   git add .
   git commit -m "Initial landing page"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/hinto-landing.git
   git push -u origin main
   ```

2. Connect to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect the HTML project
   - Click "Deploy"

### Option 2: Direct Vercel CLI

```bash
npm i -g vercel
cd C:\Development\hinto
vercel --prod
```

## Project Structure

```
hinto-landing/
├── index.html          # Main page structure
├── styles.css          # All styling + animations
├── script.js           # Scroll animations + interactions
├── logo.png            # Hinto Health logo
└── README.md           # This file
```

## Customization

### Update Calendly Link
Find and replace the Calendly URL in `index.html`:
```html
href="https://calendly.com/briankalani-headen-hintohealth/30min"
```

### Color Palette
Defined in `styles.css` CSS variables:
- `--primary-teal: #3ABAB4`
- `--dark-teal: #2C5F5D`
- `--navy: #1A3A52`

### Animations
Controlled in `script.js`:
- Card fade-in on scroll
- Button interaction feedback
- Parallax background effect

## Performance

- No external dependencies beyond Google Fonts
- Optimized for Core Web Vitals
- Mobile-first responsive design
- Semantic HTML for accessibility

## Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Android)

## License

© 2024 Hinto Health. All rights reserved.
