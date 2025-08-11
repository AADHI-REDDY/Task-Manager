# Offline Task Manager PWA

A modern, offline-first Progressive Web App (PWA) for task management built with React, Vite, and TailwindCSS.

## Features

- ✅ **Offline-First**: All tasks are stored locally in browser's LocalStorage
- 🔄 **Auto-Sync**: Automatically syncs tasks to a mock REST API when online
- 📱 **PWA Ready**: Installable on mobile and desktop devices
- 🌙 **Dark Mode**: Toggle between light and dark themes with persistence
- 📊 **Priority Management**: Organize tasks by priority (High, Medium, Low)
- 📅 **Due Dates**: Set and track task due dates
- 🔍 **Smart Sorting**: Tasks sorted by priority and due date
- 📱 **Responsive Design**: Works seamlessly on all screen sizes
- 🔌 **Online/Offline Indicator**: Visual status of network connectivity
- 💾 **Service Worker**: Caches static assets for offline use

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **PWA**: Vite PWA Plugin
- **Storage**: LocalStorage API
- **API**: Fetch API with JSONPlaceholder (mock backend)
- **Service Worker**: Workbox (via Vite PWA plugin)

## Project Structure

```
src/
├── components/           # React components
│   ├── Header.jsx       # App header with dark mode toggle
│   ├── OnlineStatus.jsx # Online/offline status indicator
│   ├── TaskForm.jsx     # Task creation/editing form
│   ├── TaskList.jsx     # Task list container
│   └── TaskItem.jsx     # Individual task item
├── hooks/               # Custom React hooks
│   ├── useOnlineStatus.js # Online/offline detection
│   └── useDarkMode.js   # Dark mode state management
├── utils/               # Utility functions
│   ├── localStorage.js  # LocalStorage CRUD operations
│   └── api.js          # API sync functions
├── App.jsx             # Main app component
├── main.jsx            # React entry point
└── index.css           # Global styles with Tailwind
public/
├── manifest.json       # PWA manifest
├── sw.js              # Service worker
└── vite.svg           # App icon
```

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd offline-task-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

### Preview Production Build

```bash
npm run preview
```

## Usage

### Adding Tasks
1. Click the "Add Task" button in the header
2. Fill in the task details:
   - **Title** (required): Brief description of the task
   - **Description** (optional): Detailed information
   - **Due Date** (optional): When the task should be completed
   - **Priority**: High, Medium, or Low
3. Click "Add Task" to save

### Managing Tasks
- **Edit**: Click the edit icon on any task to modify it
- **Delete**: Click the trash icon and confirm deletion
- **Sorting**: Tasks are automatically sorted by priority and due date

### Dark Mode
- Toggle dark mode using the moon/sun icon in the header
- Theme preference is saved and persists across sessions

### Offline Usage
- The app works completely offline after the first visit
- All tasks are stored locally in your browser
- Online/offline status is displayed at the top of the app
- When back online, tasks automatically sync to the server

## PWA Installation

### Desktop (Chrome/Edge)
1. Look for the install icon in the address bar
2. Click "Install" when prompted
3. The app will be added to your applications

### Mobile (Chrome/Safari)
1. Open the app in your mobile browser
2. Tap the "Share" button (Safari) or menu (Chrome)
3. Select "Add to Home Screen"
4. The app icon will appear on your home screen

## API Integration

The app uses JSONPlaceholder (https://jsonplaceholder.typicode.com) as a mock REST API for demonstration purposes. In a production environment, you would replace this with your actual backend API.

### API Operations
- **Create Task**: POST to `/posts`
- **Update Task**: PUT to `/posts/{id}`
- **Delete Task**: DELETE to `/posts/{id}`

## Browser Support

- Chrome 88+
- Firefox 78+
- Safari 14+
- Edge 88+

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Deployment

### Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with default settings

### Netlify
1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Or connect your Git repository for automatic deployments

## Troubleshooting

### Service Worker Issues
- Clear browser cache and reload
- Check browser developer tools for service worker status

### LocalStorage Issues
- Ensure your browser supports LocalStorage
- Check if you're in private/incognito mode (some browsers limit storage)

### PWA Installation Issues
- Ensure you're using HTTPS (required for PWA features)
- Check that all PWA requirements are met in the browser developer tools

## Future Enhancements

- [ ] Task categories and tags
- [ ] Search and filter functionality
- [ ] Task completion status
- [ ] Data export/import
- [ ] Collaborative task sharing
- [ ] Push notifications for due dates
- [ ] Advanced offline sync with conflict resolution
