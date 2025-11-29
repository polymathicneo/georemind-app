import React, { useState, useEffect } from 'react';
import { X, MapPin, Loader2 } from 'lucide-react';
import googleMapsService from '../services/googleMapsService';

const AddReminderModal = ({ isOpen, onClose, onAdd, location }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [radius, setRadius] = useState(100);
    const [address, setAddress] = useState('');
    const [isLoadingAddress, setIsLoadingAddress] = useState(false);

    // Fetch address when location changes
    useEffect(() => {
        if (isOpen && location) {
            setIsLoadingAddress(true);
            googleMapsService.reverseGeocode(location.lat, location.lng)
                .then(result => {
                    setAddress(result.formattedAddress);
                })
                .catch(error => {
                    console.error('Failed to get address:', error);
                    setAddress(`${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`);
                })
                .finally(() => {
                    setIsLoadingAddress(false);
                });
        }
    }, [isOpen, location]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd({
            title,
            description,
            radius: parseInt(radius),
            lat: location.lat,
            lng: location.lng,
            address: address
        });
        setTitle('');
        setDescription('');
        setRadius(100);
        setAddress('');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-card w-full max-w-md p-6 rounded-xl shadow-2xl border border-border animate-in fade-in zoom-in duration-200">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold">Add Location Reminder</h2>
                    <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Location Display */}
                <div className="mb-4 p-3 bg-muted/30 rounded-lg border border-border">
                    <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                        <div className="flex-1 min-w-0">
                            <div className="text-xs font-medium text-muted-foreground mb-1">Location</div>
                            {isLoadingAddress ? (
                                <div className="flex items-center gap-2 text-sm">
                                    <Loader2 className="w-3 h-3 animate-spin" />
                                    <span className="text-muted-foreground">Loading address...</span>
                                </div>
                            ) : (
                                <div className="text-sm break-words">{address}</div>
                            )}
                            <div className="text-xs text-muted-foreground mt-1">
                                {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                            </div>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full p-2 rounded-md bg-input border border-border focus:ring-2 focus:ring-primary outline-none"
                            placeholder="e.g., Buy Milk"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full p-2 rounded-md bg-input border border-border focus:ring-2 focus:ring-primary outline-none"
                            placeholder="Details..."
                            rows={3}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Radius (meters): {radius}m</label>
                        <input
                            type="range"
                            min="50"
                            max="1000"
                            step="50"
                            value={radius}
                            onChange={(e) => setRadius(e.target.value)}
                            className="w-full accent-primary"
                        />
                    </div>

                    <div className="flex justify-end gap-3 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-md hover:bg-muted transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                        >
                            Set Reminder
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddReminderModal;
