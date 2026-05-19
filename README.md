# 🌍 GeoTrack - Real-Time Device Tracker

<div align="center">
  <img src="https://raw.githubusercontent.com/harsha5200-d/real-time-device-tracker/main/public/images/banner.png" alt="GeoTrack Banner" width="100%" />
</div>

<br/>

<div align="center">
  <strong>A high-performance, real-time location tracking application built with Node.js, Socket.io, and Leaflet.js.</strong>
</div>

<br/>

<div align="center">
  <a href="#features">Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#installation">Installation</a> •
  <a href="#deployment">Deployment</a>
</div>

---

## ✨ Features

- **Real-Time Tracking**: Instantly view the geographic location of all connected devices on a dynamic map.
- **Live Updates**: Utilizes WebSockets for ultra-low latency location syncing between clients.
- **Beautiful UI/UX**: Features a modern, responsive design with floating panels, custom map tiles, and animated pulse markers.
- **Automatic Cleanup**: Instantly removes markers when a device disconnects from the network.
- **Interactive Map**: Powered by Leaflet.js with modern CARTO base maps.

## 🛠 Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+), Leaflet.js
- **Backend**: Node.js, Express.js
- **Real-Time Communication**: Socket.io
- **Map Tiles**: CARTO Voyager Base Map

## 🚀 Installation & Setup

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/harsha5200-d/real-time-device-tracker.git
   cd real-time-device-tracker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   node app.js
   ```

4. **View the app:**
   Open your browser and navigate to `http://localhost:3000`

---

## 🌐 Deployment

This application is ready to be deployed on **Render** (Recommended for WebSocket support) or any other Node.js hosting platform.

### Deploying to Render

1. Go to [Render.com](https://render.com/) and sign in.
2. Create a new **Web Service**.
3. Connect your GitHub repository.
4. Render will automatically detect the `render.yaml` configuration and deploy your application.

---

## 📄 License

This project is open-source and available under the MIT License.
