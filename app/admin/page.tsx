"use client";
import { useState } from "react";

export default function Admin() {
    const [name, setName] = useState("");
    const [lat, setLat] = useState("");
    const [lng, setLng] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);

    async function addLocation() {
        if (!name || !lat || !lng) {
            alert("Please fill in all required fields");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/locations", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name,
                    lat: parseFloat(lat),
                    lng: parseFloat(lng),
                    description
                }),
            });

            if (res.ok) {
                const data = await res.json();
                alert("Added: " + data.name);
                setName("");
                setLat("");
                setLng("");
                setDescription("");
            } else {
                alert("Failed to add location");
            }
        } catch (error) {
            console.error(error);
            alert("An error occurred");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="max-w-md mx-auto mt-10 p-8 bg-white rounded-xl shadow-lg border border-gray-100">
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Add New Location</h1>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                    <input
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="e.g. Science Building"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Latitude *</label>
                        <input
                            value={lat}
                            type="number"
                            step="any"
                            onChange={e => setLat(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="6.0..."
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Longitude *</label>
                        <input
                            value={lng}
                            type="number"
                            step="any"
                            onChange={e => setLng(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="37.5..."
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="Optional description..."
                        rows={3}
                    />
                </div>

                <button
                    onClick={addLocation}
                    disabled={loading}
                    className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow-md disabled:bg-green-400"
                >
                    {loading ? "Adding..." : "Add Location"}
                </button>
            </div>
        </div>
    );
}
