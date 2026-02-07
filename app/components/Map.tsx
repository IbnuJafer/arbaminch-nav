"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";

// Fix for default marker icon issues in Leaflet with Next.js/Webpack
const iconUrl = "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png";
const iconRetinaUrl = "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png";
const shadowUrl = "https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png";

const customIcon = new L.Icon({
    iconUrl: iconUrl,
    iconRetinaUrl: iconRetinaUrl,
    shadowUrl: shadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

interface Location {
    id: number;
    name: string;
    lat: number;
    lng: number;
    description?: string;
}

interface MapProps {
    locations: Location[];
}

export default function Map({ locations }: MapProps) {
    // Center map on Arba Minch University (approx) or the first location
    const defaultCenter: [number, number] = [6.0367, 37.545];
    const center = locations.length > 0 ? [locations[0].lat, locations[0].lng] as [number, number] : defaultCenter;

    return (
        <MapContainer center={center} zoom={15} style={{ height: "100%", width: "100%", zIndex: 0 }}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {locations.map((location) => (
                <Marker
                    key={location.id}
                    position={[location.lat, location.lng]}
                    icon={customIcon}
                >
                    <Popup>
                        <div className="p-2">
                            <h3 className="font-bold text-lg">{location.name}</h3>
                            {location.description && <p className="text-gray-600 mb-2">{location.description}</p>}
                            <a
                                href={`https://www.google.com/maps/dir/?api=1&destination=${location.lat},${location.lng}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline text-sm font-semibold"
                            >
                                Get Directions (Google Maps)
                            </a>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}
