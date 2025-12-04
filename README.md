# Modern Portfolio Website

A clean, modern, and professional portfolio website featuring smooth animations, 3D effects, and an elegant design.

## Features

✨ **Modern Design**
- Clean light background with blue accent color
- Professional typography using Inter font
- Smooth gradients and soft shadows
- Responsive layout for all devices

🎨 **3D Animations**
- Particle system background with mouse interaction
- Floating geometric shapes with parallax scrolling
- 3D transform effects on scroll
- Interactive hover animations with depth

🚀 **Smooth Interactions**
- Fade-in animations on page load
- Scroll-triggered animations for sections
- Smooth section-to-section scrolling
- Hover effects on buttons, cards, and icons

📱 **Fully Responsive**
- Mobile-first design approach
- Adapts to all screen sizes
- Touch-friendly interactions

## Sections

1. **Hero** - Eye-catching introduction with call-to-action buttons
2. **About Me** - Brief bio with skill badges
3. **Skills** - Three-column grid showcasing technical expertise
4. **Projects** - Featured project cards with descriptions and tech stacks
5. **GitHub Showcase** - Repository cards linking to your work
6. **Contact** - Multiple ways to get in touch

## How to Use

### 1. Open the Website

Simply open `index.html` in your web browser:
- Double-click the file, or
- Right-click and select "Open with" → Your preferred browser

### 2. Customize Content

#### Update Personal Information

**In `index.html`:**

- **Email**: Replace `your.email@gmail.com` with your actual email (appears in multiple places)
- **Social Links**: Update the `href` attributes for GitHub, LinkedIn, etc.
- **Resume**: Add your resume PDF and update the download links

**Example:**
```html
<!-- Change this -->
<a href="mailto:your.email@gmail.com">

<!-- To this -->
<a href="mailto:john.doe@gmail.com">
```

#### Update Projects

Find the Projects section in `index.html` and modify the project cards:

```html
<div class="project-card scroll-pop">
    <h3 class="project-title">Your Project Name</h3>
    <p class="project-description">Your project description here.</p>
    <div class="project-tags">
        <span class="tag">Tech1</span>
        <span class="tag">Tech2</span>
    </div>
    <a href="https://github.com/yourusername/repo" class="btn btn-outline">View on GitHub</a>
</div>
```

#### Update GitHub Repositories

Modify the GitHub Showcase section with your actual repositories:

```html
<div class="repo-card scroll-fade">
    <h3 class="repo-title">your-repo-name</h3>
    <p class="repo-description">Brief description of your repository</p>
    <a href="https://github.com/yourusername/repo" class="btn btn-outline">Open Repository</a>
</div>
```

#### Add Your Portrait

Replace `portrait.jpg` with your own photo:
1. Prepare a square image (recommended: 400x400px or larger)
2. Save it as `portrait.jpg` in the same folder as `index.html`
3. Or update the image path in the HTML

### 3. Customize Colors

The color scheme can be changed in `styles.css`:

```css
:root {
    --color-primary: #2563eb;        /* Main blue color */
    --color-primary-dark: #1d4ed8;   /* Darker blue for hovers */
    --color-primary-light: #3b82f6;  /* Lighter blue */
    --color-secondary: #10b981;      /* Green accent */
}
```

**To use green as primary:**
```css
:root {
    --color-primary: #10b981;        /* Green */
    --color-primary-dark: #059669;   /* Darker green */
    --color-primary-light: #34d399;  /* Lighter green */
}
```

### 4. Adjust Animations

**Disable 3D effects** (if needed):
- Remove or comment out the `<link rel="stylesheet" href="effects3d.css">` line in `index.html`

**Adjust animation speed** in `styles.css`:
```css
:root {
    --transition-fast: 150ms ease;   /* Quick animations */
    --transition-base: 250ms ease;   /* Normal speed */
    --transition-slow: 350ms ease;   /* Slower animations */
}
```

**Modify particle count** in `background3d.js`:
```javascript
this.particleCount = 80;  // Reduce for better performance
this.shapeCount = 15;     // Reduce floating shapes
```

## File Structure

```
portfolio/
├── index.html           # Main HTML file
├── styles.css           # Core styles and layout
├── effects3d.css        # 3D animation effects
├── script.js            # Interactive functionality
├── background3d.js      # 3D background animations
├── portrait.jpg         # Your portrait image
└── README.md            # This file
```

## Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ Internet Explorer (limited support)

## Performance Tips

1. **Optimize images**: Compress your portrait and any other images
2. **Reduce particles**: Lower `particleCount` in `background3d.js` for slower devices
3. **Disable 3D effects**: Remove `effects3d.css` if experiencing performance issues
4. **Test on mobile**: Always check responsiveness on actual devices

## Deployment

### Deploy to Vercel (Recommended)

1. Create a Vercel account at [vercel.com](https://vercel.com)
2. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
3. Navigate to your portfolio folder in terminal
4. Run:
   ```bash
   vercel
   ```
5. Follow the prompts to deploy

### Deploy to GitHub Pages

1. Create a GitHub repository
2. Upload all files to the repository
3. Go to Settings → Pages
4. Select the branch to deploy from
5. Your site will be live at `https://yourusername.github.io/repository-name`

### Deploy to Netlify

1. Create a Netlify account
2. Drag and drop your portfolio folder to Netlify
3. Your site will be live instantly

## Customization Ideas

- Add a dark mode toggle
- Include a blog section
- Add project screenshots/demos
- Integrate a contact form
- Add testimonials section
- Include certifications or awards
- Add a skills progress bar visualization
- Integrate Google Analytics

## Troubleshooting

**Animations not working:**
- Check that all JavaScript files are loaded
- Open browser console (F12) to check for errors
- Ensure all file paths are correct

**3D effects causing lag:**
- Reduce particle count in `background3d.js`
- Remove `effects3d.css` link from HTML
- Test on a different browser

**Images not loading:**
- Check file paths are correct
- Ensure image files are in the same directory
- Check file extensions match (jpg vs jpeg vs png)

## Credits

- **Fonts**: Inter from Google Fonts
- **Icons**: Inline SVG icons
- **Design**: Custom modern portfolio design
- **Animations**: Custom CSS and Canvas animations

## License

Free to use and modify for personal and commercial projects.

---

**Need help?** Feel free to customize this portfolio to match your personal brand and style!
