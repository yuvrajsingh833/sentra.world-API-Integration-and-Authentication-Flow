# Sentra World - Authentication & API Integration App

A modern React application demonstrating authentication flows, API integration, and route protection.

## Features

✅ **Login System**
- Username/password authentication
- Mock authentication (or ReqRes API integration)
- Token storage in localStorage
- Token expiry handling

✅ **Protected Dashboard**
- Fetches data from public APIs (ReqRes/JSONPlaceholder)
- Displays users or posts
- Beautiful card-based UI

✅ **Route Protection**
- Protected routes that redirect to login if unauthenticated
- Automatic token validation

✅ **Error & Loading Handling**
- Loading states with spinners
- Graceful error handling
- Retry functionality
- User-friendly error messages

✅ **Bonus Features**
- Axios interceptors for request/response handling
- Environment-based configuration
- Token expiry handling
- Modern, responsive UI

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Build

```bash
npm run build
```

## Configuration

Edit `src/config.js` to configure:
- API base URL
- Mock authentication mode
- Token expiry duration

## Usage

1. **Login**: Use any username and password (demo mode)
2. **Dashboard**: View users or posts from public APIs
3. **Logout**: Click logout button to clear session

## Tech Stack

- React 18
- React Router v6
- Axios
- Vite
- Modern CSS with gradients and animations

## Project Structure

```
src/
├── components/
│   ├── Login.jsx          # Login component
│   ├── Login.css
│   ├── Dashboard.jsx      # Dashboard component
│   ├── Dashboard.css
│   └── ProtectedRoute.jsx # Route protection
├── services/
│   ├── authService.js     # Authentication logic
│   └── apiService.js      # API calls with interceptors
├── config.js              # Environment configuration
├── App.jsx                # Main app component
└── main.jsx               # Entry point
```

## API Endpoints Used

- **ReqRes API**: `https://reqres.in/api` (for users and login)
- **JSONPlaceholder**: `https://jsonplaceholder.typicode.com` (for posts)

## Author
Made with ❤️ by Yuvraj Singh Rathore
