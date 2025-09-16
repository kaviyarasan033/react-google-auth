React Auth (MERN + Firebase + Google OAuth)

This project implements authentication using Firebase and Google OAuth in a MERN stack (MongoDB, Express, React, Node.js) application.
It provides secure login and registration using JWT tokens and Google login via OAuth 2.0.


🚀 Features

🔐 User authentication with JWT

🌐 Google OAuth 2.0 authentication

☁️ Firebase integration

🗄️ MongoDB for storing users

🔄 Express backend API with secure routes

⚛️ React frontend


REACT_AUTH/
│
├── firebase-auth/          # React frontend (Firebase + Google OAuth)
│   ├── public/
│   ├── src/
│   ├── .env
│   ├── package.json
│   └── README.md
│
├── server/                 # Node.js + Express backend
│   ├── models/             # MongoDB models
│   │   └── User.js
│   ├── routes/             # API routes
│   │   └── auth.js
│   ├── server.js           # Express app entry
│   ├── .env
│   └── package.json
│
├── .gitignore
└── README.md


PORT=5000
MONGO_URI=mongodb+srv://<your-username>:<your-password>@cluster.mongodb.net/react_auth?retryWrites=true&w=majority
JWT_SECRET=verylongsecretstring_here
NODE_ENV=development
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here


REACT_APP_API_URL=http://localhost:5000
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id



🔑 Google OAuth Setup

Go to Google Cloud Console
.

Create a new project and enable OAuth consent screen.

Generate OAuth Client ID (type: Web Application).

Add redirect URIs:

http://localhost:3000

http://localhost:5000/api/auth/google/callback

Copy Client ID and Client Secret into your .env.


