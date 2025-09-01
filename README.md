# UIHarbor 🚢

A community-driven platform where developers can browse, copy, and contribute beautiful, ready-to-use UI components built with HTML, CSS, and Tailwind CSS.

![UIHarbor Preview](https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop)

## ✨ Features

### 🎯 Core Functionality
- **Component Gallery**: Browse 5+ interactive UI components across different categories
- **Live Preview**: See components in action with real hover effects and animations
- **One-Click Copy**: Copy complete HTML, CSS, and JavaScript code with syntax highlighting
- **Category Filtering**: Filter components by type (Buttons, Cards, Inputs, Toggles, Loaders, etc.)
- **Responsive Design**: Fully responsive layout that works on all devices
- **Dark Theme**: Beautiful dark UI optimized for developer workflows

### 🔧 Component Categories
- **Buttons**: Interactive buttons with hover effects and animations
- **Cards**: Modern profile cards and content containers
- **Inputs**: Floating label inputs with focus animations
- **Toggle Switches**: Animated toggle switches with smooth transitions
- **Loaders**: Pulsing and animated loading indicators
- **Checkboxes & Radio Buttons**: Coming soon!

### 🎨 Technical Features
- **Tailwind CSS**: Utility-first styling with custom dark theme
- **React + TypeScript**: Type-safe component development
- **Vite**: Lightning-fast development and build tooling
- **Accessibility**: Keyboard navigation and screen reader support
- **Copy-to-Clipboard**: Seamless code copying functionality
- **Mobile Responsive**: Collapsible sidebar and touch-friendly interface

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Modern web browser

### Installation

1. **Clone and install**:
   ```bash
   git clone <your-repo>
   cd uiUniverse
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5174](http://localhost:5174) in your browser.

3. **Build for production**:
   ```bash
   npm run build
   ```

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── Sidebar.tsx      # Navigation sidebar with categories
│   ├── ComponentGrid.tsx # Grid layout for components
│   ├── ComponentCard.tsx # Individual component cards
│   └── ComponentModal.tsx # Detailed component view
├── data/
│   └── mockData.ts      # Sample component data
├── types/
│   └── index.ts         # TypeScript type definitions
└── styles/
    └── index.css        # Tailwind CSS styles
```

## 🎨 Component Structure

Each UI component includes:

```typescript
interface UIComponent {
  id: string;
  name: string;
  category: string;
  tags: string[];
  author: {
    name: string;
    avatar: string;
  };
  preview: string;    // HTML for preview
  html: string;       // Full HTML code
  css: string;        // CSS styles
  js?: string;        // Optional JavaScript
  likes: number;
  createdAt: string;
}
```

## 📱 Usage

### Browsing Components
1. Use the sidebar to filter by category
2. Click any component card to view details
3. Preview the component in the modal
4. Switch between HTML, CSS, and JS tabs

### Copying Code
- **Individual Code**: Use the copy button in each tab
- **Complete Component**: Click "Copy All" to get HTML, CSS, and JS together
- **Quick Copy**: Use the copy button on component cards

### Mobile Experience
- Tap the menu button to open/close the sidebar
- Swipe gestures supported for modal navigation
- Touch-optimized buttons and interactions

## 🛠️ Development

### Tech Stack
- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4 with PostCSS
- **Icons**: Lucide React
- **Code Highlighting**: PrismJS (planned)

### Development Commands
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Adding New Components

1. Add component data to `src/data/mockData.ts`:
```typescript
{
  id: 'unique-id',
  name: 'Component Name',
  category: 'buttons',
  tags: ['tag1', 'tag2'],
  author: { name: 'Author', avatar: 'url' },
  html: '<button>HTML code</button>',
  css: '.button { styles }',
  // ... other properties
}
```

2. The component will automatically appear in the grid

## 🔐 Security Features

- **XSS Prevention**: All user-generated content is sanitized
- **Safe Code Display**: HTML rendering is controlled and isolated
- **Content Security Policy**: Implemented for production builds
- **Error Boundaries**: Graceful error handling throughout the app

## 🚧 Roadmap

### Phase 1 (Current)
- ✅ Basic component gallery
- ✅ Category filtering
- ✅ Copy-to-clipboard functionality
- ✅ Responsive design

### Phase 2 (Planned)
- [ ] User authentication (GitHub/Email)
- [ ] Component submission form
- [ ] User profiles and favorites
- [ ] Search functionality
- [ ] Component ratings and reviews

### Phase 3 (Future)
- [ ] Component collections
- [ ] Export to CodePen/JSFiddle
- [ ] Advanced filters and sorting
- [ ] Component variations
- [ ] API for external integrations

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Add Components**: Submit new UI components
2. **Fix Bugs**: Report and fix issues
3. **Improve UX**: Enhance user experience
4. **Documentation**: Improve docs and examples

### Contribution Guidelines
1. Fork the repository
2. Create a feature branch
3. Add your component to `mockData.ts`
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **UIHarbor Team** - *Initial work* - Built with ❤️ for the developer community

## 🙏 Acknowledgments

- Inspired by [uiverse.io](https://uiverse.io)
- Icons by [Lucide](https://lucide.dev)
- Built with [Tailwind CSS](https://tailwindcss.com)
- Powered by [Vite](https://vitejs.dev) and [React](https://react.dev)

---

**Live Demo**: [http://localhost:5174](http://localhost:5174)

**Made with ❤️ by developers, for developers**
