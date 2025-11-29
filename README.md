# GeoRemind - Location-Based Reminder App

**Author:** Shubham Sedai (Neo Sedai)

A modern, location-based reminder application that helps you remember tasks when you're near specific places. Built with React, Leaflet, and Google Maps Platform APIs.

## 🚀 Live Demo

> **Deploy your own:** Follow the [Deployment Guide](./DEPLOYMENT.md) to get your public URL

<!-- After deploying, add your live demo link here:
**Live App:** [https://your-app.vercel.app](https://your-app.vercel.app)
-->

## Features

- 🗺️ **Interactive Satellite Maps** - High-resolution satellite imagery powered by Esri
- 📍 **Precise Location Search** - Google Places Autocomplete with OpenStreetMap fallback
- 🎯 **Location-Based Reminders** - Get notified when entering or leaving reminder zones
- 🧭 **Turn-by-Turn Navigation** - In-app routing to your reminder locations
- 👁️ **Street View Integration** - Mini and full street view for location preview
- 🔔 **Smart Notifications** - Browser notifications for arrival and departure
- 📱 **Progressive Web App** - Install on mobile devices for native-like experience

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Google Maps API (Optional but Recommended)

For the best location search experience, set up Google Maps Platform APIs:

1. Follow the detailed guide in [GOOGLE_MAPS_SETUP.md](./GOOGLE_MAPS_SETUP.md)
2. Add your API key to the `.env` file:
   ```
   VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
   ```

**Note:** The app will work without Google Maps API using OpenStreetMap's Nominatim service as a fallback, but Google Places provides more accurate and comprehensive location data.

### 3. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Google Maps API Benefits

With Google Maps API configured, you get:

- ✅ **More accurate location search** with Google Places Autocomplete
- ✅ **Precise geocoding** for address-to-coordinates conversion
- ✅ **Reverse geocoding** to show formatted addresses for selected locations
- ✅ **Rich place details** including business names, types, and addresses
- ✅ **$200/month free credit** (covers ~28,000 autocomplete requests)

Without API key, the app uses OpenStreetMap's Nominatim service (free, no key required).

## Usage

1. **Allow Location Access** - Grant browser permission to access your location
2. **Search for a Location** - Use the search bar to find places
3. **Click on Map** - Or click directly on the map to select a location
4. **Set Reminder** - Add a title, description, and radius for your reminder
5. **Get Notified** - Receive notifications when you enter or leave the reminder zone

## Technologies

- **React** - UI framework
- **Leaflet** - Interactive maps
- **Google Maps Platform** - Places API, Geocoding API
- **Esri World Imagery** - Satellite tile layer
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **PWA** - Progressive Web App support

## Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## 🌐 Deployment

Ready to share your app with the world? See the [Deployment Guide](./DEPLOYMENT.md) for detailed instructions on deploying to:

- **Vercel** (Recommended) - Zero-config deployment with automatic HTTPS
- **Netlify** - Simple drag-and-drop or Git integration
- **GitHub Pages** - Free hosting directly from GitHub

### Quick Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Add `VITE_GOOGLE_MAPS_API_KEY` environment variable
4. Deploy and get your public URL!

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete step-by-step instructions.

## 📝 Documentation

- [Google Maps Setup Guide](./GOOGLE_MAPS_SETUP.md) - How to get and configure your API key
- [Deployment Guide](./DEPLOYMENT.md) - Deploy to Vercel, Netlify, or GitHub Pages

## 👨‍💻 Author

**Shubham Sedai** (Neo Sedai)
- GitHub: [@polymathicneo](https://github.com/polymathicneo)

## 📄 License

MIT License - Copyright (c) 2025 Shubham Sedai

See [LICENSE](./LICENSE) file for details.
