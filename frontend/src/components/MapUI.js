import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';

// Fix for default marker icon in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png')
});

// Sleek Car Icon using standard emoji
const carIcon = L.divIcon({
  html: '<div style="font-size: 24px; text-shadow: 2px 2px 4px rgba(0,0,0,0.4);">🚗</div>',
  className: 'dummy-leaf-class',
  iconSize: [30, 30],
  iconAnchor: [15, 15]
});

// Component to dynamically set map center
const ChangeView = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
     if(center) map.flyTo(center, zoom, { duration: 1.5 });
  }, [center, map, zoom]);
  return null;
}

const MapUI = ({ center = [28.6139, 77.2090], routeCoords }) => {
  const [driverLocations, setDriverLocations] = useState({});

  useEffect(() => {
    const socket = new SockJS('http://localhost:8080/ws');
    const client = new Client({
      // For SockJS fallback mechanism in stompsjs 7:
      webSocketFactory: () => new SockJS('http://localhost:8080/ws'),
      onConnect: () => {
        console.log("Connected to WebSocket");
        client.subscribe('/topic/driver-location', (msg) => {
          if (msg.body) {
            const data = JSON.parse(msg.body);
            setDriverLocations(prev => ({
              ...prev,
              [data.driverId]: { lat: data.lat, lng: data.lng }
            }));
          }
        });
      },
      onStompError: (frame) => {
        console.error('Broker reported error: ' + frame.headers['message']);
      }
    });

    client.activate();

    return () => {
      client.deactivate();
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0">
      <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }} zoomControl={false}>
        <TileLayer
          attribution='&copy; OpenStreetMap &copy; CARTO'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        
        {/* User Location / Pickup */}
        <Marker position={center}>
          <Popup>Pickup Location</Popup>
        </Marker>

        {/* Dropoff Marker if requested */}
        {routeCoords && routeCoords.drop && (
            <Marker position={routeCoords.drop}>
               <Popup>Dropoff Location</Popup>
            </Marker>
        )}

        {/* Route Line if requested */}
        {routeCoords && routeCoords.pickup && routeCoords.drop && (
            <Polyline pathOptions={{ color: 'black', weight: 4, dashArray: '10, 10' }} positions={[routeCoords.pickup, routeCoords.drop]} />
        )}

        {/* Real-time Driver Locations */}
        {Object.entries(driverLocations).map(([id, pos]) => (
          <Marker key={id} position={[pos.lat, pos.lng]} icon={carIcon}>
            <Popup>Driver {id}</Popup>
          </Marker>
        ))}

        <ChangeView center={center} zoom={14} />
      </MapContainer>
    </div>
  );
};

export default MapUI;
