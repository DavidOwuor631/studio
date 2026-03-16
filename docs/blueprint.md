# **App Name**: FloodGuard AI

## Core Features:

- Flood Risk Dashboard: A responsive dashboard displaying current flood risk levels for the user's area, alongside real-time weather and rainfall data from external APIs.
- Interactive Flood Map: An interactive map visualizing high-risk flood zones with categorization (Low, Medium, High) using mapping tools like Leaflet.js.
- Location-based Flood Prediction: Users can enter or auto-detect their location, and the system predicts the likelihood of flooding in the next 24-48 hours using a machine learning model analyzing rainfall and historical data.
- Early Warning Alerts: Automatic trigger and notification system to alert users when a high flood risk is detected in their specified or detected area.
- Weather Data Collection & Storage: Backend services (Firebase Cloud Functions) to collect real-time weather data from external APIs (e.g., OpenWeatherMap) and store it, along with historical flood records, user locations, and alert logs in Firebase Firestore.
- Flood Prediction ML Model: A simple machine learning model that analyzes collected rainfall and historical flood data to return a flood risk score and corresponding category (Low, Medium, High).
- Firestore Database Management: Persistent storage for historical flood records, collected rainfall data, user-defined locations, and logs of triggered alerts using Firebase Firestore.

## Style Guidelines:

- Primary color: #2276BF. A confident, medium blue to signify reliability and connection to water resources, ensuring good contrast on lighter backgrounds.
- Background color: #EBF2F6. A very light, subtly tinted blue, creating a clean, airy, and trustworthy visual space, complementing the primary blue.
- Accent color: #4AD6CD. A vibrant, high-contrast aqua-marine. This energetic color draws attention to critical information, alerts, and calls-to-action without being overpowering.
- Body and headline font: 'Inter' (sans-serif). Chosen for its clear, modern, and highly readable characteristics, suitable for conveying critical information effectively to diverse communities and emergency responders.
- Use clear, concise, and universally recognizable icons to represent weather conditions, flood risk levels, location pins, and alerts. Icons should be modern and line-based for visual simplicity.
- Adopt a clean, card-based layout for the dashboard, prioritizing readability and quick scanning of information. Ensure fully responsive design for seamless experience across mobile and desktop devices, with an emphasis on intuitive navigation for emergency situations.
- Subtle, smooth animations for map interactions (zooming, panning), data updates on the dashboard, and notification pop-ups. Animations should be functional, improving user comprehension without causing distraction or delays.