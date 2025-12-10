# Frontend Folder Documentation

This folder contains the complete frontend infrastructure for the Temple Fundraiser application, built with Next.js, React, and Tailwind CSS.

## Architecture Overview

The frontend follows a **component-based architecture** using Next.js with React, implementing server-side rendering (SSR) and static site generation (SSG) for optimal performance. It uses Tailwind CSS for styling and implements a modern, responsive design.

## File Structure & Technical Details

### Core Configuration Files

#### `package.json` & `package-lock.json`
- **Purpose**: Node.js dependency management for the frontend
- **Key Dependencies**:
  - `next`: React framework with SSR/SSG capabilities
  - `react`: UI library for building user interfaces
  - `react-dom`: DOM rendering for React components
  - `tailwindcss`: Utility-first CSS framework
  - `axios`: HTTP client for API communication
  - `zod`: Schema validation for forms
  - `react-hook-form`: Form state management
  - `zustand`: Lightweight state management

#### `next.config.js`
- **Purpose**: Next.js configuration and build settings
- **Technical Details**:
  - Configures React Strict Mode for development
  - Sets up URL rewrites for dynamic routing (`/r/:ref` → `/donate?ref=:ref`)
  - Handles image optimization settings
  - Configures development vs production settings

#### `postcss.config.js`
- **Purpose**: PostCSS configuration for Tailwind CSS
- **Technical Details**: Processes Tailwind CSS utilities and applies autoprefixer for browser compatibility

#### `tailwind.config.js`
- **Purpose**: Tailwind CSS configuration
- **Technical Details**:
  - Configures custom color schemes and themes
  - Sets up responsive breakpoints
  - Configures custom fonts and spacing
  - Handles dark mode support

### Pages Folder (`pages/`)

#### `_app.js` (App Component)
- **Purpose**: Custom App component for Next.js
- **Technical Details**:
  - Wraps all pages with global styles
  - Sets up global state providers
  - Configures page-level layout components
  - Handles global CSS imports (Tailwind)

#### `index.js` (Home Page)
- **Purpose**: Landing page for the Temple Fundraiser platform
- **Technical Details**:
  - Displays featured fundraisers
  - Shows platform statistics
  - Implements hero section with call-to-action
  - Responsive grid layout for fundraiser cards
  - Real-time donation progress updates

#### `donate.js` (Donation Page)
- **Purpose**: Main donation interface for making contributions
- **Technical Details**:
  - Dynamic page that accepts fundraiser reference via query parameter
  - Razorpay payment integration
  - Form validation using Zod schemas
  - Real-time amount validation
  - Donor information capture (name, email, phone, PAN)
  - Anonymous donation option
  - Payment success/failure handling

#### `dashboard.js` (Admin Dashboard)
- **Purpose**: Administrative interface for managing the platform
- **Technical Details**:
  - Protected route requiring authentication
  - Displays platform statistics and analytics
  - User management interface
  - Fundraiser moderation tools
  - Donation tracking and reporting
  - Real-time data updates

#### `become-fundraiser.js` (Fundraiser Registration)
- **Purpose**: Registration page for new fundraisers
- **Technical Details**:
  - Multi-step registration form
  - Image upload functionality
  - Goal amount validation
  - Form validation using Zod
  - Success redirect after registration

#### `about.js` (About Page)
- **Purpose**: Information page about the temple and platform
- **Technical Details**:
  - Static content about the organization
  - Mission statement and goals
  - Contact information
  - Responsive layout with images

#### `r/` Directory
- **Purpose**: Dynamic routing for fundraiser pages
- **Technical Details**:
  - Handles `/r/:ref` URLs and redirects to `/donate?ref=:ref`
  - Provides clean, shareable URLs for fundraisers
  - Implements URL shortening functionality

### Components Folder (`components/`)

#### `NavBar.jsx` (Navigation Component)
- **Purpose**: Main navigation header for the application
- **Technical Details**:
  - Responsive hamburger menu for mobile
  - Dynamic navigation based on user authentication
  - Sticky header with scroll behavior
  - Brand logo and navigation links
  - User profile dropdown when authenticated

#### `Footer.jsx` (Footer Component)
- **Purpose**: Site footer with links and information
- **Technical Details**:
  - Contact information and social links
  - Quick navigation links
  - Copyright and legal information
  - Responsive grid layout
  - Newsletter signup form

#### `ProgressBar.jsx` (Progress Component)
- **Purpose**: Visual progress indicator for fundraisers
- **Technical Details**:
  - Animated progress bar using CSS transitions
  - Shows percentage and amount raised
  - Responsive design for different screen sizes
  - Color-coded based on progress (green for >75%, yellow for >50%, red for <50%)

#### `Invoice.js` (Invoice Component)
- **Purpose**: Donation receipt generation
- **Technical Details**:
  - Generates PDF-ready donation receipts
  - Includes donor information and payment details
  - Temple branding and contact information
  - 80G tax exemption details
  - Download and print functionality

### Library Folder (`lib/`)

#### `api.js` (API Client)
- **Purpose**: Centralized API communication layer
- **Technical Details**:
  - Axios instance with base URL configuration
  - Request/response interceptors for authentication
  - Automatic token attachment to requests
  - Error handling and retry logic
  - API service functions for all endpoints

#### `store.js` (State Management)
- **Purpose**: Global state management using Zustand
- **Technical Details**:
  - User authentication state
  - Fundraiser data management
  - Donation tracking
  - Loading states and error handling
  - Persistent state across page navigation

### Styles Folder (`styles/`)

#### `globals.css` (Global Styles)
- **Purpose**: Global CSS styles and Tailwind CSS imports
- **Technical Details**:
  - Tailwind CSS base, components, and utilities
  - Custom CSS variables for theming
  - Global typography settings
  - Responsive design utilities
  - Animation and transition definitions

### Public Folder (`public/`)

#### `logo.jpg` (Brand Logo)
- **Purpose**: Temple logo and branding asset
- **Technical Details**: Optimized JPEG image for web use, used across the application for consistent branding

## Technical Implementation Details

### State Management
- **Zustand**: Lightweight state management for global application state
- **React Hook Form**: Form state management with validation
- **Local Storage**: Persistent user authentication tokens

### API Integration
- **Axios**: HTTP client with interceptors for authentication
- **Base URL**: Configurable via environment variables
- **Error Handling**: Centralized error handling with user-friendly messages
- **Retry Logic**: Automatic retry for failed requests

### Form Validation
- **Zod**: Schema-based validation for type safety
- **React Hook Form**: Real-time form validation
- **Custom Validation**: Business logic validation (amount limits, required fields)

### Payment Integration
- **Razorpay**: Secure payment gateway integration
- **Webhook Handling**: Server-side payment verification
- **Error Handling**: Payment failure recovery and user feedback

### Responsive Design
- **Tailwind CSS**: Mobile-first responsive design
- **Breakpoints**: sm, md, lg, xl for different screen sizes
- **Flexbox/Grid**: Modern CSS layout techniques
- **Touch-Friendly**: Optimized for mobile devices

### Performance Optimization
- **Next.js SSR/SSG**: Server-side rendering for faster initial load
- **Image Optimization**: Automatic image compression and lazy loading
- **Code Splitting**: Automatic JavaScript bundle splitting
- **Caching**: Browser caching for static assets

## Security Features

1. **Input Sanitization**: XSS protection for user inputs
2. **CSRF Protection**: Cross-site request forgery prevention
3. **HTTPS Enforcement**: Secure communication protocol
4. **Content Security Policy**: Prevents injection attacks
5. **Rate Limiting**: API request throttling
6. **Authentication**: JWT-based secure authentication

## Browser Compatibility

- **Chrome**: Full support (latest 2 versions)
- **Firefox**: Full support (latest 2 versions)
- **Safari**: Full support (latest 2 versions)
- **Edge**: Full support (latest 2 versions)
- **Mobile Browsers**: iOS Safari, Chrome Mobile, Samsung Internet

## Environment Variables

Create a `.env.local` file in the frontend root:

```bash
NEXT_PUBLIC_API_URL=http://localhost:5001/api
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
```

## Development Workflow

1. **Local Development**: `npm run dev` - Starts development server on port 3000
2. **Production Build**: `npm run build` - Creates optimized production build
3. **Production Start**: `npm start` - Starts production server
4. **Linting**: `npm run lint` - Runs ESLint for code quality

## Deployment Considerations

- **Static Export**: Can be deployed to CDN for optimal performance
- **Server-Side Rendering**: Requires Node.js server for SSR
- **Environment Variables**: Must be configured for production API endpoints
- **Domain Configuration**: CORS settings must match production domain

## Error Handling

The frontend implements comprehensive error handling:
- **API Errors**: Network failures, server errors, validation errors
- **Payment Errors**: Razorpay integration failures, payment declines
- **Form Errors**: Client-side validation with user-friendly messages
- **404 Errors**: Custom 404 page for missing routes
- **Global Error Boundary**: Prevents application crashes

## Accessibility Features

- **ARIA Labels**: Screen reader support for interactive elements
- **Keyboard Navigation**: Full keyboard accessibility
- **Color Contrast**: WCAG 2.1 AA compliant color schemes
- **Focus Management**: Proper focus handling for dynamic content
- **Semantic HTML**: Proper HTML5 semantic elements