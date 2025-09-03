# TV Tracker Frontend

A retro-futuristic '90s-styled TV show tracking application built with Next.js, TypeScript, and Tailwind CSS.

![TV Tracker Screenshot](https://via.placeholder.com/800x400/0f0f23/00ffff?text=TV+Tracker+Screenshot)

## ✨ Features

- **Retro-Futuristic Design**: Neon accents, subtle scanlines, CRT-inspired UI elements
- **Show Management**: Add, edit, delete, and track your TV shows
- **Watch Status**: Mark shows as watched/unwatched with 1-5 star ratings
- **Community View**: See what other users are watching
- **Responsive Design**: Works perfectly on desktop and mobile
- **Real-time Updates**: Optimistic UI updates with SWR
- **Authentication**: JWT-based login system

## 🚀 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + CSS Variables
- **State Management**: Zustand
- **Data Fetching**: SWR
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## 🎨 Design Philosophy

The app combines the nostalgic aesthetic of '90s computer interfaces with modern UX principles:

- **Neon Cyan Accents**: Primary accent color for interactive elements
- **Subtle Grid Background**: Animated CSS grid with very low opacity
- **Scanline Overlay**: Subtle moving scanlines for CRT nostalgia
- **Rounded Corners**: Modern rounded corners with inner glow effects
- **Typography**: IBM Plex Mono for UI elements, Inter for body text
- **Micro-interactions**: Smooth hover effects and spring animations

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Access to the TV Tracker API backend

## 🛠️ Local Development

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd tv-tracker-frontend
npm install
```

### 2. Environment Setup

```bash
cp env.example .env.local
```

Edit `.env.local` and set your API base URL:

```env
NEXT_PUBLIC_API_BASE_URL=https://tv-api-objt.onrender.com
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🌐 API Endpoints

The frontend consumes these backend endpoints:

- `POST /auth/login` - User authentication
- `GET /shows` - Fetch all shows (with optional watched filter)
- `POST /shows` - Create new show
- `PATCH /shows/{id}` - Update show title
- `DELETE /shows/{id}` - Delete show
- `POST /shows/{id}/watch` - Mark show as watched with rating
- `DELETE /shows/{id}/watch` - Mark show as unwatched
- `GET /users/{username}/watched` - Get user's watched shows
- `GET /users/{username}/unwatched` - Get user's unwatched shows

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**: Ensure your code is in a GitHub repository

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Set framework preset to "Next.js"

3. **Environment Variables**:
   - Add `NEXT_PUBLIC_API_BASE_URL` with your API URL
   - Example: `https://tv-api-objt.onrender.com`

4. **Deploy**: Click "Deploy" and wait for build completion

### Manual Deployment

```bash
npm run build
npm start
```

## 📱 Usage

### Authentication
1. Navigate to `/login`
2. Enter your username and password
3. Click "LOGIN" to authenticate

### Managing Shows
1. **Add Show**: Use the "ADD SHOW" form at the top
2. **Edit Title**: Click the menu (⋮) on any show card → "Edit"
3. **Mark Watched**: Click the watched toggle → select rating (1-5 stars)
4. **Delete Show**: Click the menu (⋮) → "Delete" → confirm

### Navigation
- **Home (/)** - Manage your shows with tabs for All/Watched/Unwatched
- **Community (/users)** - View other users' shows
- **Header** - Logo, navigation, user menu, logout

## 🎯 Key Components

- **ShowCard**: Individual show display with actions
- **WatchedToggle**: Toggle watch status with rating
- **RatingStars**: Interactive 1-5 star rating component
- **AddShow**: Inline form for adding new shows
- **EmptyState**: Beautiful empty state messages
- **ConfirmDialog**: Confirmation dialogs for destructive actions

## 🔧 Customization

### Colors
Modify CSS variables in `app/globals.css`:

```css
:root {
  --accent: 180 100% 50%;        /* Neon cyan */
  --glow: 180 100% 50%;          /* Glow effects */
  --background: 0 0% 3.9%;       /* Dark background */
  --foreground: 0 0% 98%;        /* Light text */
}
```

### Animations
Adjust animation timings in `tailwind.config.ts`:

```typescript
animation: {
  'grid-fade': 'grid-fade 20s ease-in-out infinite',
  'scanline': 'scanline 2s linear infinite',
}
```

## 🐛 Troubleshooting

### Common Issues

1. **API Connection Failed**
   - Verify `NEXT_PUBLIC_API_BASE_URL` is correct
   - Check if backend is running and accessible
   - Ensure CORS is properly configured

2. **Authentication Issues**
   - Clear browser localStorage
   - Check JWT token expiration (60 minutes)
   - Verify backend auth endpoint is working

3. **Build Errors**
   - Ensure Node.js version is 18+
   - Clear `.next` folder and reinstall dependencies
   - Check TypeScript compilation errors

### Debug Mode

Enable debug logging by setting in browser console:

```javascript
localStorage.setItem('debug', 'tv-tracker:*')
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Design Inspiration**: '90s computer interfaces, CRT monitors, retro-futuristic aesthetics
- **Icons**: [Lucide React](https://lucide.dev/) for beautiful, consistent icons
- **Animations**: [Framer Motion](https://www.framer.com/motion/) for smooth interactions
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) for utility-first CSS

---

Built with ❤️ and lots of neon glow effects
