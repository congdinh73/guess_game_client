
# 🎮 Guessing Game Client

A modern, responsive web client for the Guessing Game API built with React and Vite. Players can register, login, guess numbers from 1-5, purchase additional turns, view their profile, and check the leaderboard.

![React](https://img.shields.io/badge/React-18.2.0-blue.svg)
![Vite](https://img.shields.io/badge/Vite-4.4.5-646CFF.svg)
![Axios](https://img.shields.io/badge/Axios-1.5.0-5A29E4.svg)
![React Router](https://img.shields.io/badge/React_Router-6.16.0-CA4245.svg)

## ✨ Features

- 🔐 **User Authentication**: Secure registration and login with JWT tokens
- 🎯 **Number Guessing Game**: Guess numbers from 1-5 with real-time feedback
- 💰 **Turn Management**: Purchase additional turns to continue playing
- 👤 **User Profile**: View personal statistics and information
- 🏆 **Leaderboard**: Check top players and rankings
- 📱 **Responsive Design**: Modern UI that works on all devices
- 🔔 **Toast Notifications**: Real-time success/error messages
- 🎨 **Modern UI**: Gradient backgrounds, smooth animations, and intuitive design

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.2.0
- **Build Tool**: Vite 4.4.5
- **Routing**: React Router DOM 6.16.0
- **HTTP Client**: Axios 1.5.0
- **Notifications**: React Toastify 9.1.3
- **Styling**: CSS3 with modern design system
- **State Management**: React Hooks (useState, useEffect)

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager
- **Guessing Game API** server running (default: http://localhost:8080)

## 🚀 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd guess_game_client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API endpoint** (optional)
   - Open `vite.config.js`
   - Update the proxy target if your API server runs on a different port

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to [http://localhost:5173](http://localhost:5173)
   - The app will automatically reload when you make changes

## 📖 Usage

### For Players:
1. **Register**: Create a new account with username, email, and password
2. **Login**: Authenticate with your credentials
3. **Play Game**: Guess numbers from 1-5 and earn points
4. **Buy Turns**: Purchase additional turns when you run out
5. **View Profile**: Check your statistics and personal information
6. **Leaderboard**: See how you rank against other players

### For Developers:
- **Development**: Use `npm run dev` for hot-reloading development server
- **Build**: Use `npm run build` to create production build
- **Preview**: Use `npm run preview` to preview production build locally

## 🔗 API Integration

The client integrates with the Guessing Game API with the following endpoints:

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User authentication
- `GET /api/game/me` - Get user profile and stats
- `POST /api/game/guess` - Submit number guess
- `POST /api/game/buy-turns` - Purchase additional turns
- `GET /api/game/leaderboard` - Get leaderboard data

### API Configuration

The API proxy is configured in `vite.config.js`:

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
})
```

## 📁 Project Structure

```
guess_game_client/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   ├── App.css          # Main styles and design system
│   ├── App.jsx          # Main application component with routing
│   ├── index.css        # Global styles
│   └── main.jsx         # Application entry point
├── index.html
├── package.json
├── vite.config.js       # Vite configuration with API proxy
└── README.md
```

### Key Components

- **App.jsx**: Main application with routing and all game components
- **App.css**: Comprehensive styling with modern design system
- **Components**:
  - `Register`: User registration form
  - `Login`: User authentication form
  - `Game`: Main guessing game interface
  - `BuyTurns`: Turn purchase interface
  - `Profile`: User profile display
  - `Leaderboard`: Rankings display
  - `Layout`: Main layout wrapper
  - `Header`: Navigation header

## 🎨 Customization

### Styling
- **Color Variables**: Modify CSS custom properties in `:root` for theme changes
- **Component Styles**: Each component has dedicated CSS classes
- **Responsive Design**: Media queries for mobile and tablet optimization

### API Integration
- **Backend URL**: Update proxy configuration in `vite.config.js`
- **API Endpoints**: Modify axios calls in component files
- **Error Handling**: Customize error messages and user feedback

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Troubleshooting

### Common Issues:

**API Connection Failed**
- Ensure the backend API server is running on the correct port
- Check `vite.config.js` proxy configuration

**Build Errors**
- Clear node_modules: `rm -rf node_modules && npm install`
- Check Node.js version compatibility

**Styling Issues**
- Clear browser cache
- Check for CSS conflicts in developer tools

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed description
3. Include browser console errors and steps to reproduce

---

**Happy Gaming! 🎉**
