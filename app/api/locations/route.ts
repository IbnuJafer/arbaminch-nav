import { NextResponse } from "next/server";

interface Location {
    id: number;
    name: string;
    lat: number;
    lng: number;
    description?: string;
}

let locations: Location[] = [
    { id: 1, name: "Main Gate", lat: 6.0367, lng: 37.545, description: "Main entrance to the campus" },
    { id: 2, name: "Library", lat: 6.038, lng: 37.547, description: "Central library building" },
];

export async function GET() {
    return NextResponse.json(locations);
}

export async function POST(request: Request) {
    const body = await request.json();
    const newLocation: Location = {
        id: Date.now(),
        name: body.name,
        lat: body.lat,
        lng: body.lng,
        description: body.description
    };
    locations.push(newLocation);
    return NextResponse.json(newLocation);
}
