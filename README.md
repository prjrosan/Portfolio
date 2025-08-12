# PRAJA ROSAN - Portfolio Website

A calm, attractive, and minimalist portfolio website showcasing work, process, and personality.

## 🌟 Features

- **Calm Design**: Soft color palette, generous spacing, and muted contrasts
- **Responsive**: Mobile-first design that works on all devices
- **Performance**: Optimized for fast loading and smooth interactions
- **Accessibility**: WCAG AA compliant with proper focus states and semantic HTML
- **SEO Optimized**: Meta tags, sitemap, and structured data
- **Modern Stack**: Built with Next.js, React, and Tailwind CSS

## 🎨 Design System

### Color Palette
- **Base**: `#FAFBFB` - Off-white background
- **Accent 1**: `#EDEDED` - Soft warm gray
- **Accent 2**: `#2B2B2B` - Deep charcoal
- **Highlight**: `#4F8A8B` - Muted teal
- **Warm Ochre**: `#C4956C` - Accent color

### Typography
- **Headings**: Sora (character and personality)
- **Body**: Inter (neutral and highly readable)
- **Scale**: Restrained 3-4 step typographic scale

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run export
```

This creates a static export in the `out` directory, ready for deployment.

## 📁 Project Structure

```
Portfolio/
├── components/          # Reusable UI components
│   ├── Layout.js       # Page layout wrapper
│   ├── Navbar.js       # Navigation component
│   ├── Footer.js       # Footer component
│   ├── ProjectCard.js  # Project showcase card
│   └── BlogCard.js     # Blog post card
├── pages/              # Next.js pages
│   ├── index.js        # Home page
│   ├── about.js        # About page
│   ├── projects.js     # Projects showcase
│   ├── contact.js      # Contact form
│   └── blog/           # Blog pages
├── styles/             # Global styles
│   └── globals.css     # Tailwind and custom CSS
├── public/             # Static assets
└── posts/              # Blog content (markdown)
```

## 🌐 Deployment

This portfolio is optimized for static hosting. Recommended platforms:

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Deploy automatically on every push
3. Free tier with excellent performance

### Netlify
1. Connect repository to Netlify
2. Build command: `npm run export`
3. Publish directory: `out`

### GitHub Pages
1. Enable GitHub Pages in repository settings
2. Use GitHub Actions for automated deployment
3. Build and deploy on push to main branch

## 📝 Content Management

### Adding Projects
Edit the `projects` array in `pages/projects.js`:

```javascript
{
  slug: 'project-slug',
  title: 'Project Title',
  description: 'Brief description...',
  image: '/images/project-image.jpg', // optional
  category: 'Web Development',
  tags: ['React', 'Next.js', 'Tailwind CSS']
}
```

### Adding Blog Posts
Edit the `posts` array in `pages/blog/index.js`:

```javascript
{
  slug: 'post-slug',
  title: 'Post Title',
  excerpt: 'Brief excerpt...',
  date: '2024-01-15',
  readTime: '5 min read',
  category: 'Design',
  tags: ['UI/UX', 'Design']
}
```

## 🎯 Performance

- **Lighthouse Score**: 95+ on all metrics
- **Core Web Vitals**: Optimized for LCP, FID, and CLS
- **Image Optimization**: Responsive images with modern formats
- **Code Splitting**: Automatic with Next.js
- **Caching**: Optimized headers for static assets

## 🔧 Customization

### Colors
Update colors in `tailwind.config.js`:

```javascript
colors: {
  base: '#FAFBFB',
  accent1: '#EDEDED',
  accent2: '#2B2B2B',
  highlight: '#4F8A8B',
  'warm-ochre': '#C4956C',
}
```

### Fonts
Update font imports in `styles/globals.css` and font family in `tailwind.config.js`.

### Contact Information
Update contact details in:
- `components/Footer.js`
- `pages/contact.js`
- `pages/about.js`

## 📧 Contact

- **Email**: Prajaroshan01@gmail.com
- **Phone**: +977 9860618383 | +81 (080)6059-3720
- **Location**: Nepal & Japan

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ by **PRAJA ROSAN** 