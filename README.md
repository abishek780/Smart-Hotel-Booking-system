# 🏨 Cursior AI - Hotel Booking Application

A full-stack hotel booking web application built with React (Vite) frontend and Node.js/Express backend.

## ✨ Features

### 🔍 Search & Discovery
- **Location-based search** with autocomplete suggestions
- **Interactive date picker** for check-in/check-out dates
- **Guest count selection** with dynamic validation
- **Real-time filtering** of hotel results

### 🏨 Hotel Information
- **Comprehensive hotel details** with high-quality images
- **Star ratings** with visual representation
- **Amenities listing** with icons (WiFi, AC, Pool, etc.)
- **Pricing information** with per-night rates
- **Room types** and availability details

### 📱 Responsive Design
- **Mobile-first approach** with responsive layouts
- **Tablet and desktop** optimized interfaces
- **Touch-friendly** interactive elements
- **Modern UI/UX** with smooth animations

### 🛠️ Technical Features
- **RESTful API** with Express.js backend
- **Modular component architecture** in React
- **State management** with React hooks
- **Error handling** and loading states
- **CORS enabled** for cross-origin requests

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cursior-ai-hotel-booking
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```

3. **Start the development servers**
   ```bash
   npm run dev
   ```

This will start both the backend (port 5000) and frontend (port 3000) servers concurrently.

### Manual Setup

If you prefer to set up the servers separately:

#### Backend Setup
```bash
cd backend
npm install
npm run dev
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 📁 Project Structure

```
cursior-ai-hotel-booking/
├── backend/
│   ├── database/
│   │   └── hotels.json          # Mock hotel data
│   ├── models/
│   │   └── Hotel.js             # Hotel data operations
│   ├── controllers/
│   │   └── hotelController.js   # HTTP request handlers
│   ├── routes/
│   │   └── hotelRoutes.js       # API route definitions
│   ├── server.js                # Express server setup
│   ├── package.json
│   └── config.env               # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx       # Navigation header
│   │   │   ├── SearchForm.jsx   # Search functionality
│   │   │   └── HotelCard.jsx    # Hotel display card
│   │   ├── pages/
│   │   │   ├── Home.jsx         # Main search page
│   │   │   └── HotelDetail.jsx  # Hotel detail page
│   │   ├── services/
│   │   │   └── api.js           # API communication
│   │   ├── App.jsx              # Main app component
│   │   └── main.jsx             # React entry point
│   ├── package.json
│   └── vite.config.js           # Vite configuration
├── package.json                 # Root package.json
└── README.md
```

## 🔌 API Endpoints

### Hotels
- `GET /api/hotels` - Get all hotels or filter by location
- `GET /api/hotels/:id` - Get specific hotel by ID
- `GET /api/hotels/locations` - Get all available locations

### Health Check
- `GET /api/health` - API health status

## 🎨 UI Components

### SearchForm
- Location input with autocomplete
- Date picker for check-in/check-out
- Guest count selector
- Search validation

### HotelCard
- Hotel image with price overlay
- Star rating display
- Amenities with icons
- Action buttons (View Details, Book Now)

### HotelDetail
- Full hotel information
- Image gallery
- Detailed amenities list
- Contact information
- Room types

## 🛠️ Technologies Used

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **React DatePicker** - Date selection
- **Axios** - HTTP client
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware
- **Morgan** - HTTP request logger

## 🎯 Key Features Implementation

### 1. Hotel Search by Location
- Search bar with location filtering
- Autocomplete dropdown with available locations
- Real-time results update

### 2. Date Selection
- Interactive calendar components
- Check-in/check-out date validation
- Minimum date constraints

### 3. Responsive Design
- Mobile-first CSS Grid and Flexbox
- Breakpoint-based responsive layouts
- Touch-friendly interface elements

### 4. Hotel Display
- Grid layout for search results
- Card-based hotel information
- Image optimization with lazy loading

### 5. Amenities System
- Icon-based amenity display
- Categorized amenities listing
- Expandable amenity sections

### 6. State Management
- React hooks for local state
- Dynamic updates on search changes
- Loading and error states

## 🔧 Development

### Available Scripts

#### Root Level
```bash
npm run dev          # Start both frontend and backend
npm run server       # Start backend only
npm run client       # Start frontend only
npm run install-all  # Install all dependencies
npm run build        # Build frontend for production
npm run start        # Start production backend
```

#### Backend
```bash
cd backend
npm run dev          # Start development server
npm start            # Start production server
```

#### Frontend
```bash
cd frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

## 🌐 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
```

### Frontend
The frontend uses Vite's proxy configuration to communicate with the backend API.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Hotel images from Unsplash
- Icons from Lucide React
- UI inspiration from modern booking platforms

---

**Built with ❤️ by Cursior AI** 