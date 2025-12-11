# Product Designer Portfolio

![App Preview](https://imgix.cosmicjs.com/3a8b7440-d69e-11f0-ad81-f101153797dd-photo-1618005182384-a83a8bd57fbe-1765463552229.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern, animation-focused portfolio website for product designers built with Next.js and Cosmic CMS. Features full-width agency-style layouts, smooth transitions, and dynamic content management.

## Features

- Dynamic project showcase with detailed case studies
- Design principles section highlighting systematic thinking
- Reusable content sections (hero, testimonials, contact)
- Smooth scroll-based animations with Framer Motion
- Responsive full-width layout
- Professional about page with skills and social links
- Image optimization with imgix
- TypeScript for type safety
- Server-side rendering for optimal performance

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=693ad47429f51b74cc1f43ae&clone_repository=693ad70d29f51b74cc1f43de)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a model for product designer portfolio with about page, reusable sections, design system focused content. Do not use emojis anywhere"

### Code Generation Prompt

> Based on the content model I created for "Create a model for product designer portfolio with about page, reusable sections, design system focused content. Do not use emojis anywhere", now build a complete web application that showcases this content. Include a modern, full width agency style, good typography, animation focused design with proper navigation, content display with next.js

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- Next.js 16.0.7 (App Router)
- React 19.0.1
- TypeScript
- Tailwind CSS
- Framer Motion (animations)
- Cosmic CMS SDK
- Bun runtime

## Getting Started

### Prerequisites

- Bun installed on your machine
- A Cosmic account with your content already set up

### Installation

1. Clone this repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Cosmic SDK Examples

### Fetching Projects

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: projects } = await cosmic.objects
  .find({ type: 'projects' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching About Information

```typescript
const { object: about } = await cosmic.objects
  .findOne({ type: 'about', slug: 'about' })
  .props(['id', 'title', 'metadata'])
  .depth(1)
```

### Fetching Design Principles

```typescript
const { objects: principles } = await cosmic.objects
  .find({ type: 'design-principles' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This application uses Cosmic CMS to manage all content. Your content is organized into four main object types:

- **About**: Singleton containing professional information, bio, skills, and social links
- **Projects**: Portfolio projects with case studies, galleries, and project details
- **Design Principles**: Systematic design approach organized by categories
- **Reusable Sections**: Flexible hero, testimonial, and contact sections

All content updates in Cosmic automatically reflect on the live site through server-side rendering.

## Deployment Options

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add your environment variables in the Vercel dashboard
4. Deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Create a new site in Netlify
3. Connect your repository
4. Add your environment variables in Netlify settings
5. Deploy

Make sure to set the following environment variables in your deployment platform:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`
<!-- README_END -->