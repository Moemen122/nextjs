# Next.js Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Page-based Routing**: Multiple pages (Home, About, Projects, Contact) using Next.js App Router
- **Server-Side Rendering**: Projects page uses async server components for data fetching
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Image Optimization**: Next.js Image component for optimized image loading
- **TypeScript**: Full type safety throughout the application
- **CSS Modules**: Example CSS module styling in ProjectCard component
- **Dark Mode Support**: Automatic dark mode based on system preferences

## Project Structure

```
portfolio-website/
├── app/
│   ├── about/
│   │   └── page.tsx          # About page
│   ├── contact/
│   │   └── page.tsx          # Contact page
│   ├── projects/
│   │   ├── page.tsx          # Projects page (SSR)
│   │   └── ProjectCard.module.css  # CSS Module example
│   ├── layout.tsx            # Root layout with navigation
│   ├── page.tsx              # Home page
│   └── globals.css           # Global styles
├── components/
│   └── Navigation.tsx        # Navigation component
└── public/
    └── (add your images here)
```

## Getting Started

1. Navigate to the project directory:

```bash
cd portfolio-website
```

2. Add your images to the `/public` folder:
   - profile.jpg (400x400px recommended)
   - about-image.jpg (600x400px recommended)
   - project1.jpg, project2.jpg, project3.jpg (800x600px recommended)

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Update Personal Information

1. Edit `app/page.tsx` to update your name and tagline
2. Edit `app/about/page.tsx` to add your bio and skills
3. Edit `app/projects/page.tsx` to add your actual projects

### Styling Options

The project uses Tailwind CSS by default, but also includes an example of CSS Modules:

- See `app/projects/ProjectCard.module.css` for CSS Module usage
- You can add more CSS modules or use styled-components if preferred

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and deploy

### Other Platforms

- **Netlify**: Connect your GitHub repo and deploy
- **AWS Amplify**: Use the Amplify console to deploy
- **Docker**: Build with `npm run build` and serve with `npm start`

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Technologies Used

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- ESLint

## License

MIT
