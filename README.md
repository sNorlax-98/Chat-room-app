# Anonymous Chat Room App 🌸

A cute and modern chat room application with 6-digit authentication codes. Features real-time messaging with Socket.IO and a dreamy pastel design.

## Features

- **6-Digit Room Codes**: Private room access with hardcoded codes (111998 for Anupam, 081999 for Anku)
- **Real-Time Chat**: Powered by Socket.IO for instant messaging
- **Cute & Dreamy Design**: Pastel gradients, floating animations, and chat bubble styling
- **Modern UI**: Responsive design with smooth animations
- **Local Storage**: Persists room code between sessions

## Tech Stack

- **Frontend**: React 18, Socket.IO Client
- **Backend**: Express.js, Socket.IO Server
- **Database**: MongoDB (or MongoDB Memory Server for testing)
- **Deployment**: Ready for production builds

## Room Codes

| Code | User |
|------|------|
| 111998 | Anupam |
| 081999 | Anku |

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd chat-room-app

# Install dependencies
npm install
cd client && npm install
cd ../server && npm install
cd ..

# Start development servers
npm run dev
```

## Available Scripts

- `npm run dev` - Start both client and server in development mode
- `npm run client` - Start only the React frontend (port 3000)
- `npm run server` - Start only the Express backend (port 5000)
- `npm run build` - Build the production React app
- `npm run install:all` - Install all dependencies

## Project Structure

```
chat-room-app/
├── client/           # React frontend
│   ├── public/       # Static files (index.html)
│   └── src/          # React components and styles
│       ├── App.jsx   # Main App component
│       ├── App.css   # Main styles
│       └── components/
│           ├── AuthScreen.jsx    # Login screen
│           ├── ChatRoom.jsx      # Chat interface
│           └── MessageList.jsx   # Message display
├── server/           # Express backend
│   ├── socket/       # Socket.IO handlers
│   ├── routes/       # API routes
│   └── models/       # Database models
├── package.json      # Root package config
└── README.md
```

## Design Features

- Gradient background with floating star animations
- Pastel color palette with pink, purple, and blue accents
- Chat bubbles with gradient backgrounds
- Typing indicators with animated dots
- Blurred glass-morphism effects
- Comic Sans and custom Google Fonts

## Environment

- Node.js 14+ with npm
- MongoDB (optional - uses mongodb-memory-server in-memory database if unavailable)

## License

Private project - codes are confidential.