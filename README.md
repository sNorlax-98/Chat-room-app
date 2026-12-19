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

## AWS Amplify Deployment

### Quick Deploy (Frontend Only)

This app is configured for AWS Amplify hosting with GitHub integration.

1. **Fork/Clone the repository** to your GitHub account
2. **Go to AWS Amplify Console**: https://console.aws.amazon.com/amplify/home
3. **Click "Get started"** under "Host web applications"
4. **Connect your GitHub account** and select the repository
5. **Configure build settings**:
   - Build command: `cd client && npm install && npm run build`
   - Output directory: `client/build`
   - Branch: `main`
6. **Review and deploy** - Amplify will automatically build and host

### For Real-Time Chat (with Backend)

The frontend works with Amplify hosting, but for real-time chat functionality, you'll also need to deploy the backend:

**Option A: Render (Recommended for Socket.IO)**
- Create a new Render Web Service
- Use the `server/` directory
- Set build command: `npm install`
- Start command: `npm start` (or `npm run dev` for development)
- Add environment variable: `CLIENT_URL=https://your-amplify-app.amplifyapp.com`

**Option B: AWS EC2**
- Launch an EC2 instance (Ubuntu Server recommended)
- Follow the deployment steps below
- Configure security groups for port 5000

**Option C: Docker on AWS ECS**
- Build Docker image with both client and server
- Use nginx to serve the React build and proxy to Node.js server

### Backend Deployment Steps (EC2 Method)

```bash
# On your EC2 instance
cd /home/ubuntu
git clone https://github.com/sNorlax-98/Chat-room-app.git
cd chat-room-app/server
npm install
npm install pm2 -g
pm2 start index.js --name "chat-room-server"
```

Then update `client/src/App.jsx` to point to your deployed server URL.

### Environment Variables for Production

After deploying the frontend, set these in Amplify:
- `REACT_APP_SERVER_URL` - Your backend server URL (e.g., https://your-server.com)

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
├── amplify.yml       # Amplify build configuration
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

## Security

- **Authentication**: 6-digit room codes are hardcoded and private
- **No user registration**: Anonymous access with secret codes
- **Frontend secrets**: Codes are not exposed in the client code

## License

Private project - codes are confidential.