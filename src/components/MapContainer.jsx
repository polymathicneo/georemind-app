import React, { useEffect, useState } from 'react';
import { MapContainer as LeafletMap, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import { useReminders } from '../context/ReminderContext';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import L from 'leaflet';
import 'leaflet-routing-machine';
import SearchBar from './SearchBar';
import { X } from 'lucide-react';

// Fix for default marker icon
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const LocationMarker = () => {
    const { userLocation } = useReminders();
    const map = useMap();

    useEffect(() => {
        if (userLocation) {
            // Only fly to user location on initial load or if explicitly requested
            // For now, we'll keep it simple and just show the marker
        }
    }, [userLocation, map]);

    return userLocation === null ? null : (
        <Marker position={[userLocation.lat, userLocation.lng]}>
            <Popup>You are here</Popup>
        </Marker>
    );
};

const RoutingMachine = ({ destination }) => {
    const map = useMap();
    const { userLocation } = useReminders();
    const [routingControl, setRoutingControl] = useState(null);

    useEffect(() => {
        if (!userLocation || !destination) return;

        if (routingControl) {
            map.removeControl(routingControl);
        }

        const control = L.Routing.control({
            waypoints: [
                L.latLng(userLocation.lat, userLocation.lng),
                L.latLng(destination.lat, destination.lng)
            ],
            routeWhileDragging: true,
            showAlternatives: false,
            fitSelectedRoutes: true,
            show: false,
            lineOptions: {
                styles: [{ color: '#6366f1', weight: 4 }]
            }
        }).addTo(map);

        setRoutingControl(control);

        return () => {
            if (control) map.removeControl(control);
        };
    }, [userLocation, destination, map]);

    return null;
};

const MapContainer = ({ onMapClick }) => {
    const { reminders, userLocation, retryLocation, permissionStatus } = useReminders();
    const [mapInstance, setMapInstance] = useState(null);
    const [destination, setDestination] = useState(null);
    const [miniViewLocation, setMiniViewLocation] = useState(null);

    // Default to a central location if user location is not yet available
    const center = userLocation ? [userLocation.lat, userLocation.lng] : [51.505, -0.09];

    const MapEvents = () => {
        const map = useMap();
        useEffect(() => {
            map.on('click', (e) => {
                onMapClick(e.latlng);
            });
            return () => {
                map.off('click');
            };
        }, [map]);
        return null;
    };

    const handleLocationSelect = (location) => {
        if (mapInstance) {
            mapInstance.flyTo([location.lat, location.lng], 19);
            setDestination(location);
        }
    };

    const handleLocateMe = () => {
        if (userLocation && mapInstance) {
            mapInstance.flyTo([userLocation.lat, userLocation.lng], 19);
        } else {
            retryLocation();
            if (permissionStatus === 'denied') {
                alert("Location access is denied. Please enable it in your browser settings.");
            } else {
                alert("Fetching location... Please wait.");
            }
        }
    };

    const handleOpenStreetView = () => {
        if (mapInstance) {
            const center = mapInstance.getCenter();
            window.open(`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${center.lat},${center.lng}`, '_blank');
        }
    };

    return (
        <div className="h-full w-full relative">
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] w-full max-w-sm px-4">
                <SearchBar onLocationSelect={handleLocationSelect} />
            </div>

            <div className="absolute bottom-20 right-4 z-[1000] flex flex-col gap-2">
                <button
                    onClick={handleOpenStreetView}
                    className="bg-card p-3 rounded-full shadow-lg border border-border hover:bg-muted transition-colors"
                    title="Open Full Street View"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M2 12h20" /><path d="M2 12l5-5" /><path d="M2 12l5 5" /><path d="M22 12l-5-5" /><path d="M22 12l-5 5" /><rect x="8" y="8" width="8" height="8" rx="1" /></svg>
                </button>
                <button
                    onClick={handleLocateMe}
                    className="bg-card p-3 rounded-full shadow-lg border border-border hover:bg-muted transition-colors"
                    title="Locate Me"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><line x1="12" x2="12" y1="2" y2="5" /><line x1="12" x2="12" y1="19" y2="22" /><line x1="2" x2="5" y1="12" y2="12" /><line x1="19" x2="22" y1="12" y2="12" /><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="3" /></svg>
                </button>
            </div>

            {/* Mini Street View Container */}
            {miniViewLocation && (
                <div className="absolute bottom-4 left-4 z-[1000] w-72 h-56 bg-black border-2 border-white shadow-xl rounded-lg overflow-hidden animate-in slide-in-from-bottom-10">
                    <button
                        onClick={() => setMiniViewLocation(null)}
                        className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full z-10 hover:bg-black/80"
                    >
                        <X size={16} />
                    </button>
                    <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.google.com/maps?layer=c&cbll=${miniViewLocation.lat},${miniViewLocation.lng}&cbp=12,0,0,0,0&output=svembed`}
                        frameBorder="0"
                        allowFullScreen
                        title="Mini Street View"
                    ></iframe>
                </div>
            )}

            <LeafletMap
                center={center}
                zoom={13}
                scrollWheelZoom={true}
                className="h-full w-full rounded-xl"
                ref={setMapInstance}
                maxZoom={22}
            >
                {/* Enforced Satellite Layer (Esri World Imagery) */}
                <TileLayer
                    attribution='Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
                    url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                    maxNativeZoom={19}
                    maxZoom={22}
                />

                <LocationMarker />
                <MapEvents />

                {destination && <RoutingMachine destination={destination} />}

                {reminders.map(reminder => (
                    <React.Fragment key={reminder.id}>
                        <Marker position={[reminder.lat, reminder.lng]}>
                            <Popup>
                                <div className="font-bold">{reminder.title}</div>
                                <div className="text-sm">{reminder.description}</div>
                                <div className="flex flex-col gap-2 mt-2">
                                    <button
                                        onClick={() => setDestination({ lat: reminder.lat, lng: reminder.lng })}
                                        className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded hover:bg-primary/90 w-full"
                                    >
                                        Navigate Here
                                    </button>
                                    <button
                                        onClick={() => setMiniViewLocation({ lat: reminder.lat, lng: reminder.lng })}
                                        className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded hover:bg-secondary/90 w-full"
                                    >
                                        Mini Street View
                                    </button>
                                    <a
                                        href={`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${reminder.lat},${reminder.lng}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-xs text-muted-foreground hover:underline w-full text-center block"
                                    >
                                        Open Full View
                                    </a>
                                </div>
                            </Popup>
                        </Marker>
                        <Circle
                            center={[reminder.lat, reminder.lng]}
                            radius={reminder.radius}
                            pathOptions={{ color: reminder.completed ? 'gray' : 'blue', fillColor: reminder.completed ? 'gray' : 'blue' }}
                        />
                    </React.Fragment>
                ))}
            </LeafletMap>
        </div>
    );
};

export default MapContainer;
