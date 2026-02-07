"use client";
import { useEffect, useState, useMemo } from "react";
import dynamic from "next/dynamic";

interface Location {
    id: number;
    name: string;
    lat: number;
    lng: number;
    description?: string;
}

export default function MapPage() {
    const [locations, setLocations] = useState<Location[]>([]);
    const [search, setSearch] = useState("");

    const Map = useMemo(() => dynamic(
        () => import("../components/Map"),
        {
            loading: () => <div className="h-full w-full flex items-center justify-center bg-gray-100 rounded-lg">Loading Map...</div>,
            ssr: false
        }
    ), []);

    useEffect(() => {
        fetch("/api/locations")
            .then(res => res.json())
            .then(data => setLocations(data));
    }, []);

    const filtered = locations.filter(l =>
        l.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)] overflow-hidden">
            {/* Sidebar List */}
            <div className="w-full lg:w-1/3 p-4 overflow-y-auto bg-white border-r border-gray-200 z-10 box-border">
                <h1 className="text-2xl font-bold mb-4">Locations</h1>

                <div className="mb-4">
                    <input
                        type="text"
                        placeholder="Search places..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>

                <div className="space-y-3">
                    {filtered.map(l => (
                        <div key={l.id} className="p-3 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer group">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="font-semibold text-blue-600 group-hover:text-blue-700">{l.name}</h2>
                                    <p className="text-xs text-gray-500 mt-1">
                                        {l.lat}, {l.lng}
                                    </p>
                                </div>
                                <button
                                    className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        window.open(`https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lng}`, '_blank');
                                    }}
                                >
                                    Directions
                                </button>
                            </div>
                            {l.description && (
                                <p className="text-sm text-gray-600 mt-2 line-clamp-2">{l.description}</p>
                            )}
                        </div>
                    ))}
                    {filtered.length === 0 && (
                        <p className="text-center text-gray-500 py-8">No locations found.</p>
                    )}
                </div>
            </div>

            {/* Map View */}
            <div className="w-full lg:w-2/3 h-[50vh] lg:h-auto relative z-0">
                <Map locations={filtered} />
            </div>
        </div>
    );
}
