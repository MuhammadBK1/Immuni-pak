# Immuni-Pak - Polio Management Web Application

A comprehensive Polio Management Web Application built with React, designed for tracking vaccinations, managing patient records, and locating vaccination centers.

## Features

### Parent Portal
- **Patient Info**: View and manage child's health information
- **Vaccination History**: Track completed and upcoming vaccinations with detailed records
- **Centers Nearby**: Interactive map showing vaccination centers with directions
- **AI Health Assistant**: Chatbot for vaccination-related queries

### Worker Portal
- **Dashboard**: Manage patient records and vaccination schedules
- **Vaccination Management**: Record and track vaccinations
- **Reports & Analytics**: View vaccination statistics

## Technology Stack

- **React 19** - UI framework
- **React Router** - Navigation and routing
- **Leaflet/React-Leaflet** - Interactive maps
- **Vite** - Build tool and dev server

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── BottomNavigation.jsx
│   └── BottomNavigation.css
├── context/            # React context providers
│   └── AuthContext.jsx
├── pages/              # Page components
│   ├── RoleSelection.jsx
│   ├── ParentPortal.jsx
│   ├── parent/         # Parent portal pages
│   │   ├── PatientInfo.jsx
│   │   ├── VaccinationHistory.jsx
│   │   ├── CentersNearby.jsx
│   │   └── Chatbot.jsx
│   ├── WorkerPortal.jsx
│   └── worker/         # Worker portal pages
│       └── WorkerDashboard.jsx
├── services/           # API service layer
│   └── api.js
├── App.jsx             # Main app component
└── main.jsx            # Entry point
```

## API Integration

The application includes an API service layer (`src/services/api.js`) that can be configured to connect to a backend API. Currently, it uses mock data for development.

To connect to a real API:
1. Set the `VITE_API_BASE_URL` environment variable
2. Update the API service methods to match your backend endpoints

## Features Implemented

✅ Role-based authentication (Parent/Worker portals)
✅ Patient information management
✅ Vaccination history tracking with status indicators
✅ Interactive map for vaccination centers
✅ AI Health Assistant chatbot
✅ Responsive design for mobile and desktop
✅ Error handling and loading states
✅ Navigation between screens
✅ Logout functionality

## Future Enhancements

- Backend API integration
- User authentication with JWT tokens
- Database persistence
- Real-time updates
- Push notifications for upcoming vaccinations
- Advanced analytics and reporting
- Multi-language support

## License

This project is part of the Immuni-Pak Healthcare System.
