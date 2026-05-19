const socket = io();

// UI Elements
const connectionStatus = document.getElementById('connection-status');
const deviceCountEl = document.getElementById('device-count');
const yourCoordsEl = document.getElementById('your-coords');

// Initialize Map
const map = L.map("map", {
    zoomControl: false // Customizing controls
}).setView([0, 0], 16);

// Add modern dark/light tile layer
L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
}).addTo(map);

// Add custom zoom control
L.control.zoom({
    position: 'bottomright'
}).addTo(map);

// Socket Connection Status
socket.on('connect', () => {
    connectionStatus.textContent = 'Live';
    connectionStatus.style.color = 'var(--success)';
});

socket.on('disconnect', () => {
    connectionStatus.textContent = 'Offline';
    connectionStatus.style.color = '#ef4444';
});

// User Markers Data
const markers = {};

// Custom Marker Icon
const createCustomIcon = (isSelf) => {
    return L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="
            background-color: ${isSelf ? '#2563eb' : '#ef4444'};
            width: 16px;
            height: 16px;
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 0 10px rgba(0,0,0,0.3);
            position: relative;
            transform: translate(-50%, -50%);
        ">
        <div style="
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 30px;
            height: 30px;
            background-color: ${isSelf ? 'rgba(37, 99, 235, 0.2)' : 'rgba(239, 68, 68, 0.2)'};
            border-radius: 50%;
            animation: pulse 2s infinite;
        "></div>
        </div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });
};

const updateDeviceCount = () => {
    deviceCountEl.textContent = Object.keys(markers).length;
};

// Geolocation Handling
if (navigator.geolocation) {
    navigator.geolocation.watchPosition(
        (position) => {
            const { latitude, longitude } = position.coords;

            // Update UI
            yourCoordsEl.textContent = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;

            // Send Location
            socket.emit("send-location", { latitude, longitude });

            // If it's the first time getting location, center map
            if (Object.keys(markers).length === 0) {
                 map.setView([latitude, longitude], 16);
            }
        },
        (error) => {
            console.error(error);
            yourCoordsEl.textContent = "Location access denied";
        },
        {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 0,
        }
    );
} else {
    yourCoordsEl.textContent = "Geolocation not supported";
}

// Socket Events
socket.on("receive-location", (data) => {
    const { id, latitude, longitude } = data;
    const isSelf = id === socket.id;

    if (markers[id]) {
        markers[id].setLatLng([latitude, longitude]);
    } else {
        markers[id] = L.marker([latitude, longitude], { 
            icon: createCustomIcon(isSelf) 
        }).addTo(map)
        .bindPopup(isSelf ? 'You' : `Device ${id.substring(0, 4)}`);
        
        updateDeviceCount();
    }
});

socket.on("user-disconnected", (id) => {
    if (markers[id]) {
        map.removeLayer(markers[id]);
        delete markers[id];
        updateDeviceCount();
    }
});