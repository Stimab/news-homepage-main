# News Homepage

A responsive news homepage inspired by the Frontend Mentor News homepage challenge. I built this project with React, Tailwind CSS, and Vite, recreating the desktop and mobile designs and adding an interactive mobile navigation menu.

![News homepage preview](./preview.jpg)

## Overview

### Features

- Responsive layout for mobile, tablet, and desktop screens
- Mobile navigation menu with an overlay and close action
- Interactive hover and focus states
- Locally hosted Inter font files
- Reusable React components for the header, navigation, content, and mobile menu

### Built with

- React 19
- React DOM
- React Router DOM
- Tailwind CSS 4
- Vite 8
- JavaScript and JSX
- CSS

## What I learned

Building this project strengthened my understanding of:

- Translating a static design into reusable React components
- Using Tailwind utility classes for responsive layouts
- Managing UI state for a mobile navigation overlay
- Structuring frontend assets and applying custom fonts
- Organizing a Vite project and component hierarchy

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm

### Run locally

```bash
git clone https://github.com/Stimab/news-homepage-main.git
cd news-homepage-main/newshomepage
npm install
npm run dev
```

Open the local URL shown by Vite in your browser.

### Available scripts

Run these commands from the `newshomepage` directory:

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## Project structure

```text
newshomepage/
├── public/
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   └── images/
│   ├── components/
│   │   ├── Contents.jsx
│   │   ├── Header.jsx
│   │   ├── Homepage.jsx
│   │   ├── MobileMenu.jsx
│   │   ├── MobileNav.jsx
│   │   ├── NavDesktop.jsx
│   │   └── WebImage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

## Author

- GitHub: [Stimab](https://github.com/Stimab)
- Frontend Mentor: [@Stimab](https://www.frontendmentor.io/profile/Stimab)

## Acknowledgments

This project is based on the [Frontend Mentor News homepage challenge](https://www.frontendmentor.io/challenges/news-homepage-H6SWTa1MFl). The design assets and style guide helped guide the implementation.
