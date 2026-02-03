import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet icons in webpack/vite
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Sub-component to center map
function ChangeView({ center }) {
    const map = useMap();
    map.setView(center, 15);
    return null;
}

const EmergencyMap = ({ patientLoc, warriorLoc }) => {
    // Default to New Delhi if no location
    const defaultCenter = [28.6139, 77.2090];
    const center = patientLoc ? [patientLoc.lat, patientLoc.long] : defaultCenter;

    return (
        <div className="h-full w-full rounded-2xl overflow-hidden border border-gray-200">
            <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {patientLoc && (
                    <>
                        <ChangeView center={[patientLoc.lat, patientLoc.long]} />
                        <Marker position={[patientLoc.lat, patientLoc.long]}>
                            <Popup>
                                <span className="font-bold text-red-600">Emergency Location</span>
                            </Popup>
                        </Marker>
                    </>
                )}

                {warriorLoc && (
                    <Marker position={[warriorLoc.lat, warriorLoc.long]}>
                        <Popup>
                            <span className="font-bold text-blue-600">Responded Warrior</span>
                        </Popup>
                    </Marker>
                )}
            </MapContainer>
        </div>
    );
};

export default EmergencyMap;
