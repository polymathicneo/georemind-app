import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

const ReminderContext = createContext();

export const useReminders = () => useContext(ReminderContext);

export const ReminderProvider = ({ children }) => {
    const [reminders, setReminders] = useState(() => {
        const saved = localStorage.getItem('reminders');
        return saved ? JSON.parse(saved) : [];
    });
    const [userLocation, setUserLocation] = useState(null);
    const [permissionStatus, setPermissionStatus] = useState('prompt');

    // Track which reminders the user is currently inside to detect exit events
    const insideRemindersRef = useRef(new Set());

    useEffect(() => {
        localStorage.setItem('reminders', JSON.stringify(reminders));
    }, [reminders]);

    useEffect(() => {
        startLocationTracking();
        return () => {
            if (watchIdRef.current) navigator.geolocation.clearWatch(watchIdRef.current);
        };
    }, []);

    const watchIdRef = useRef(null);

    const startLocationTracking = () => {
        if (!navigator.geolocation) {
            console.error("Geolocation is not supported by this browser.");
            setPermissionStatus('unsupported');
            return;
        }

        setPermissionStatus('prompt');

        const handleSuccess = (position) => {
            const { latitude, longitude } = position.coords;
            setUserLocation({ lat: latitude, lng: longitude });
            setPermissionStatus('granted');
            checkProximity({ lat: latitude, lng: longitude });
        };

        const handleError = (error) => {
            console.error("Error getting location:", error);
            if (error.code === 1) setPermissionStatus('denied');
            else if (error.code === 2) setPermissionStatus('unavailable');
            else if (error.code === 3) setPermissionStatus('timeout');
        };

        // Try to get immediate position first
        navigator.geolocation.getCurrentPosition(handleSuccess, handleError, {
            enableHighAccuracy: true,
            timeout: 5000
        });

        // Then start watching
        if (watchIdRef.current) navigator.geolocation.clearWatch(watchIdRef.current);

        watchIdRef.current = navigator.geolocation.watchPosition(handleSuccess, handleError, {
            enableHighAccuracy: true,
            maximumAge: 10000,
            timeout: 10000,
        });
    };

    const retryLocation = () => {
        startLocationTracking();
    };

    const checkProximity = (currentLocation) => {
        const currentlyInside = new Set();

        reminders.forEach(reminder => {
            if (reminder.completed) return;

            const distance = calculateDistance(
                currentLocation.lat,
                currentLocation.lng,
                reminder.lat,
                reminder.lng
            );

            const isInside = distance <= reminder.radius;

            if (isInside) {
                currentlyInside.add(reminder.id);
                // Trigger entry notification if not already inside
                if (!insideRemindersRef.current.has(reminder.id)) {
                    triggerNotification(reminder, 'enter');
                }
            } else {
                // Trigger exit notification if was previously inside
                if (insideRemindersRef.current.has(reminder.id)) {
                    triggerNotification(reminder, 'exit');
                }
            }
        });

        // Update the ref to the current state
        insideRemindersRef.current = currentlyInside;
    };

    const calculateDistance = (lat1, lon1, lat2, lon2) => {
        const R = 6371e3; // metres
        const φ1 = lat1 * Math.PI / 180;
        const φ2 = lat2 * Math.PI / 180;
        const Δφ = (lat2 - lat1) * Math.PI / 180;
        const Δλ = (lon2 - lon1) * Math.PI / 180;

        const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return R * c;
    };

    const triggerNotification = (reminder, type) => {
        if (Notification.permission === 'granted') {
            showNotification(reminder, type);
        } else if (Notification.permission !== 'denied') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    showNotification(reminder, type);
                }
            });
        }
    };

    const showNotification = (reminder, type) => {
        const title = type === 'enter'
            ? `Arrived: ${reminder.title}`
            : `Leaving: ${reminder.title}`;

        const body = type === 'enter'
            ? `You are near ${reminder.title}. ${reminder.description || ''}`
            : `You are leaving the area of ${reminder.title}. Don't forget!`;

        new Notification(title, { body });
    };

    const addReminder = (reminder) => {
        setReminders(prev => [...prev, { ...reminder, id: Date.now(), completed: false }]);
    };

    const deleteReminder = (id) => {
        setReminders(prev => prev.filter(r => r.id !== id));
        insideRemindersRef.current.delete(id);
    };

    const toggleReminder = (id) => {
        setReminders(prev => prev.map(r => r.id === id ? { ...r, completed: !r.completed } : r));
    };

    return (
        <ReminderContext.Provider value={{
            reminders,
            userLocation,
            addReminder,
            deleteReminder,
            toggleReminder,
            permissionStatus,
            retryLocation
        }}>
            {children}
        </ReminderContext.Provider>
    );
};
