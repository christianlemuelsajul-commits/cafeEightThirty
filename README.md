# Cafe Eight Thirty 830

Modern responsive coffee shop landing page for **Cafe Eight Thirty 830** in **Robinsons Place Boracay Station B**.

Built with:

- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Overview

This project is a warm, mobile-first landing page designed for:

- tourists
- remote workers
- coffee lovers
- students

The site highlights the cafe atmosphere, menu teasers, location details, testimonials, and social media touchpoints.

## Features

- Responsive sticky navbar
- Cozy hero section with premium cafe styling
- About section with feature cards
- Menu highlight cards
- Experience section for ambiance and workspace-friendly messaging
- Location section with embedded Google Map
- Testimonial slider
- Social media section instead of a contact form
- SEO basics including metadata, Open Graph tags, Twitter tags, structured data, favicon, and robots.txt

## Project Structure

```text
src/
  assets/
    cafe-eight-thirty-logo.svg
  components/
    layout/
      Footer.jsx
      MobileQuickActions.jsx
      Navbar.jsx
    meta/
      Seo.jsx
    sections/
      About.jsx
      Experience.jsx
      Hero.jsx
      Location.jsx
      MenuHighlights.jsx
      Socials.jsx
      Testimonials.jsx
    ui/
      BrandLogo.jsx
      SectionHeading.jsx
  data/
    siteContent.js
  App.jsx
  index.css
  main.jsx
```

## Getting Started

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Branding Notes

- Logo asset is stored in `src/assets/cafe-eight-thirty-logo.svg`
- Social preview image is stored in `public/og-image.svg`
- Site icon is stored in `public/favicon.svg`

## Current Status

The landing page is fully built and pushed to GitHub with:

- responsive layout improvements
- refined logo handling in navbar and footer
- SEO starter setup
- social-first engagement section

