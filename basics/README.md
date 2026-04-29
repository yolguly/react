# React Hello World - Full Project

A complete React single-page application with a modern component structure, styling, and responsive design.

## Project Structure

```
react/
├── public/
│   ├── index.html
│   └── images/
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── Features.js
│   │   ├── FeatureCard.js
│   │   └── Footer.js
│   ├── styles/
│   │   ├── index.css
│   │   ├── App.css
│   │   ├── Header.css
│   │   ├── Hero.css
│   │   ├── Features.css
│   │   ├── FeatureCard.css
│   │   └── Footer.css
│   ├── App.js
│   └── index.js
├── package.json
├── .gitignore
└── README.md
```

## Features

- **Component-Based Architecture**: Modular, reusable components
- **Responsive Design**: Mobile-first, works on all device sizes
- **Dark Mode**: Theme toggle functionality
- **Interactive Elements**: Button click counter
- **Modern Styling**: CSS with gradients, animations, and transitions
- **SEO Friendly**: Proper semantic HTML structure

## Components

- **Header**: Navigation bar with dark mode toggle
- **Hero**: Main landing section with call-to-action buttons and counter
- **Features**: Grid of feature cards showcasing React benefits
- **FeatureCard**: Reusable card component
- **Footer**: Contact and links information

## Installation

### Using React Scripts (Recommended)

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

### Using CDN (No Build Step)

Open `index.html` (legacy version) directly in your browser. This version uses React from CDN.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm eject` - Ejects from Create React App (irreversible)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- React 18.2.0
- CSS3 (Flexbox, Grid, Animations)
- JavaScript ES6+
- HTML5

## Customization

### Adding Images

Place image files in `public/images/` and reference them in components:
```jsx
<img src="/images/your-image.png" alt="Description" />
```

### Modifying Styles

All component styles are in `src/styles/`. Each component has its own CSS file for better organization.

### Adding Components

Create new component files in `src/components/` and import them in `App.js`.

## Dark Mode

The app includes a built-in dark mode toggle. Styles automatically adjust based on the `.dark-mode` class.

## License

This project is open source and available under the MIT License.

## Author

Created as a demonstration of React best practices and modern web development.
