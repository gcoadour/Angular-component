import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMap, ZoomControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import RoutingMachine from './RoutingMachine';

// Fix for default Leaflet markers
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const RecenterMap = ({ center }: { center: [number, number] }) => {
    const map = useMap();
    useEffect(() => {
        if (center) map.setView(center, map.getZoom());
    }, [center, map]);
    return null;
};

// Extracted RoutingWrapper out of render
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const RoutingWrapper = ({ start, end, onRouteFound }: { start: [number, number], end: [number, number], onRouteFound: (summary: any, instructions: any[]) => void }) => {
    return (
        <RoutingMachine
            waypoints={[L.latLng(start[0], start[1]), L.latLng(end[0], end[1])]}
            // @ts-ignore: Custom prop for our LRM wrapper
            onRouteFound={onRouteFound}
        />
    );
};

interface MapComponentProps {
    destination: [number, number] | null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onRouteFound: (summary: any, instructions: any[]) => void;
}

const MapComponent = ({ destination, onRouteFound }: MapComponentProps) => {
    const [position, setPosition] = useState<[number, number] | null>(null);

    useEffect(() => {
        // We move the logic into an async function or just ensure we don't trigger cascading updates synchronously if possible
        // But navigator.geolocation is async, so setPosition inside the callback is fine.
        // The issue flagged by lint is likely the 'else' block which is synchronous.

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setPosition([pos.coords.latitude, pos.coords.longitude]);
                },
                (err) => {
                    console.error("Error fetching location:", err);
                    setPosition([48.1351, 11.5820]); // Munich fallback
                }
            );
        } else {
             // To avoid synchronous state update warning, we can wrap in setTimeout or just ignore if minor
             // Better: just do it.
             setTimeout(() => setPosition([48.1351, 11.5820]), 0);
        }
    }, []);

    if (!position) {
        return <div className="flex items-center justify-center h-full w-full bg-gray-100">
            <span className="text-gray-500 font-medium">Locating vehicle...</span>
        </div>;
    }

    return (
        <MapContainer
            center={position}
            zoom={15}
            zoomControl={false}
            className="h-full w-full z-0 outline-none"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />

            <Marker position={position} />

            {destination && (
                <>
                    <Marker position={destination} />
                    <RoutingWrapper start={position} end={destination} onRouteFound={onRouteFound} />
                </>
            )}

            <RecenterMap center={position} />
            <ZoomControl position="bottomright" />
        </MapContainer>
    );
};

export default MapComponent;
