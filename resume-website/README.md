# Futuristic Resume Website 🚀

A modern, visually stunning resume website with authentication featuring cutting-edge design with glassmorphism, smooth animations, and interactive user experience.

## ✨ Features

- **🔐 Authentication System**: Login page with session management and logout functionality
- **🎨 Futuristic Design**: Dark theme with vibrant gradients, glassmorphism effects, and neon accents
- **✍️ Typing Animation**: Dynamic hero section with auto-typing effect
- **📊 Animated Skills**: Progress bars with smooth animations on scroll
- **📅 Timeline Experience**: Beautiful timeline layout for work history
- **🖼️ Project Showcase**: Interactive project cards with hover effects
- **📱 Fully Responsive**: Mobile-first design that works on all devices
- **🎭 Smooth Animations**: Scroll-triggered reveal animations throughout
- **🔗 Social Links**: Animated social media links

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser!

### Installation

1. Navigate to the project directory:
```bash
cd C:\Users\PradeepDevulapalli\.gemini\antigravity\scratch\resume-website
```

2. Open `login.html` in your web browser

### Login Credentials

```
Username: demo
Password: demo123
```

## 📁 Project Structure

```
resume-website/
├── login.html          # Login page with authentication
├── index.html          # Main resume page
├── style.css           # Complete CSS design system
├── script.js           # JavaScript for interactivity & auth
└── README.md           # This file
```

## 🎯 Usage

1. **Login**: Start at `login.html` and enter the demo credentials
2. **Navigate**: Use the navigation bar to jump to different sections
3. **Explore**: Scroll through to see animations and interactive elements
4. **Logout**: Click the "Logout" button in the navigation to return to login

## 🎨 Design Features

### Color Palette
- **Primary Background**: Deep space blue (#0a0e27)
- **Accent Cyan**: Electric cyan (#00d4ff)
- **Accent Purple**: Vibrant purple (#b24bf3)
- **Accent Pink**: Hot pink (#ff2e97)

### Key Design Elements
- **Glassmorphism**: Frosted glass effect on cards
- **Gradient Overlays**: Dynamic color gradients
- **Smooth Transitions**: 0.3s ease transitions
- **Micro-animations**: Hover effects and scroll reveals
- **Custom Scrollbar**: Gradient-themed scrollbar

## 🔧 Customization

### Update Personal Information

Edit `index.html` to customize:
- Name and title in the hero section
- About me description
- Skills and proficiency levels
- Work experience timeline
- Project details
- Contact information and social links

### Modify Colors

Edit CSS custom properties in `style.css`:
```css
:root {
  --color-accent-cyan: #00d4ff;
  --color-accent-purple: #b24bf3;
  /* Add your custom colors */
}
```

### Change Login Credentials

Edit the authentication logic in `login.html`:
```javascript
if (username === 'your-username' && password === 'your-password') {
  // Login logic
}
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🌟 Sections

1. **Hero**: Eye-catching introduction with typing animation
2. **About**: Personal information and background
3. **Skills**: Categorized skills with animated progress bars
4. **Experience**: Timeline of work history
5. **Projects**: Showcase of featured projects
6. **Contact**: Social media links and contact information

## 🔒 Authentication Flow

1. User visits `login.html`
2. Enters credentials
3. On success: `localStorage` stores session → redirects to `index.html`
4. On `index.html`: Checks authentication status
5. If not authenticated: Redirects back to login
6. Logout: Clears session → redirects to login

## 💡 Tips

- **Images**: The website uses placeholder images. Replace them with your own in the `loadImages()` function in `script.js`
- **Content**: Update all text content in `index.html` to match your resume
- **SEO**: Update meta tags in both HTML files for better search engine optimization
- **Performance**: Images are loaded as canvas placeholders for fast initial load

## 🎓 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom properties, Grid, Flexbox, Animations
- **JavaScript (ES6+)**: Intersection Observer, Local Storage, DOM manipulation
- **Google Fonts**: Inter font family

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork this project and customize it for your own use!

---

**Made with ❤️ using modern web technologies**
