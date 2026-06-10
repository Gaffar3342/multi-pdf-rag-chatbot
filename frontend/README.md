# Multi PDF RAG Chatbot - Frontend

A modern, production-ready React frontend for the Multi PDF RAG Chatbot backend. Built with Vite, TypeScript, Tailwind CSS, and React best practices.

## Features

- 🎨 **Beautiful Dark Theme**: Modern SaaS-style interface with Slate colors
- 📱 **Responsive Design**: Fully responsive on mobile, tablet, and desktop
- 📤 **Drag & Drop Upload**: Easy PDF upload with drag-and-drop support
- 💬 **Chat Interface**: ChatGPT-like message bubbles with markdown rendering
- ⌨️ **Keyboard Shortcuts**: Enter to send, Shift+Enter for new line
- 🎭 **Loading States**: Skeleton loaders and typing animations
- 🔔 **Toast Notifications**: Success, error, and info notifications
- 💾 **Persistent History**: Chat messages and file uploads saved to localStorage
- 🎯 **Type Safe**: Full TypeScript support
- ⚡ **Fast**: Built with Vite for lightning-fast development and builds

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Edit .env.local and set your backend API URL
# VITE_API_BASE_URL=http://localhost:8000

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`

## Available Scripts

```bash
npm run dev      # Start development server with HMR
npm run build    # Build for production
npm run preview  # Preview production build locally
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # UI building blocks
│   ├── chat/           # Chat-related components
│   ├── upload/         # Upload-related components
│   ├── layout/         # Layout (Sidebar, MainContent)
│   └── common/         # Common (Toast, Loaders, etc.)
├── services/           # API integration (Axios)
├── context/            # React Context providers
├── hooks/              # Custom React hooks
├── types/              # TypeScript interfaces
├── utils/              # Helper functions
├── constants/          # App configuration
├── store/              # Zustand state
├── App.tsx             # Root component
├── globals.css         # Tailwind styles
└── main.tsx            # Entry point
```

## Tech Stack

- **React 18**: UI framework
- **Vite**: Lightning-fast build tool
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first styling
- **React Context API**: State management
- **Zustand**: Global UI state
- **Axios**: HTTP client
- **react-markdown**: Markdown rendering
- **lucide-react**: Beautiful icons

## Features Overview

### 📤 PDF Upload
- Drag-and-drop interface
- File validation
- Upload progress tracking
- File information display
- Upload history in sidebar

### 💬 Chat Interface
- ChatGPT-style message bubbles
- Markdown and syntax highlighting
- Auto-scroll to latest message
- Typing animation
- Keyboard shortcuts (Enter/Shift+Enter)

### 🎨 UI/UX
- Beautiful dark theme
- Responsive design (mobile-first)
- Smooth animations
- Toast notifications
- Empty states

### 💾 Persistence
- Chat history (localStorage)
- File list (localStorage)
- UI state (sidebar, preferences)

## Environment Configuration

Create `.env.local` in the frontend directory:

```
VITE_API_BASE_URL=http://localhost:8000
```

Environment variations:
- **Local**: `http://localhost:8000`
- **Staging**: `https://api-staging.example.com`
- **Production**: `https://api.example.com`

## API Integration

The frontend connects to the backend via:

```
POST /documents/upload   # Upload PDFs
POST /chat              # Send questions
GET  /test-search       # Test vector search
```

All endpoints are type-safe through `src/services/`

## Component Highlights

### ChatSection
Complete chat interface with message management and API integration.

### UploadSection
PDF upload with validation, progress tracking, and file listing.

### Sidebar
Navigation, file history, and settings with responsive collapse.

### Toast System
Global notification system for success, error, and info messages.

## Styling

Built with Tailwind CSS and custom utilities:

```
Buttons:      btn-primary, btn-secondary, btn-ghost
Inputs:       input-field
Cards:        card, card-hover
Messages:     message-bubble, message-user, message-ai
```

Dark theme colors:
- Background: `bg-slate-950`
- Secondary: `bg-slate-900`
- Text: `text-slate-50`
- Borders: `border-slate-800`
- Accents: Blue, purple, green

## Performance

- **Code splitting**: Lazy-loaded components
- **Memoization**: Optimized re-renders
- **Asset optimization**: SVG icons
- **Minimal bundle**: Tree-shaking enabled
- **Fast builds**: Vite's esbuild

Current build size: ~22KB CSS, ~343KB JS (gzip)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation
- High contrast dark theme
- Focus states on all interactive elements

## Development Tips

### Adding a new component
1. Create file in appropriate `components/` subfolder
2. Export from component folder (no index files needed with path aliases)
3. Import using `@/components/` alias

### Adding API integration
1. Create service in `src/services/`
2. Use typed request/response from `src/types/`
3. Use Axios instance from `src/services/api`

### State management
- Local state: React `useState`
- Context state: Use providers in `src/context/`
- Global UI state: Zustand store in `src/store/`

### Styling
- Use Tailwind utility classes
- Custom components in `globals.css`
- No CSS modules needed

## Troubleshooting

### Dev server issues
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Build errors
```bash
npm run build  # See detailed error messages
```

### API connection issues
- Verify `VITE_API_BASE_URL` in `.env.local`
- Ensure backend is running
- Check browser console for errors

## Future Enhancements

- User authentication
- Multiple conversations
- PDF viewer
- Chat export
- Dark/light theme toggle
- Command palette
- Code snippet copying

## Contributing

When modifying code:
1. Use TypeScript for all new code
2. Follow existing component patterns
3. Keep components modular and reusable
4. Test responsiveness on mobile/tablet
5. Use Tailwind classes for styling
6. Add proper error handling

## License

Part of the Multi PDF RAG Chatbot project.

```
