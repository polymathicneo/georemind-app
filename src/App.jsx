import React, { useState } from 'react';
import MapContainer from './components/MapContainer';
import ReminderList from './components/ReminderList';
import AddReminderModal from './components/AddReminderModal';
import { useReminders } from './context/ReminderContext';
import { Bell, MapPin, Navigation } from 'lucide-react';

function App() {
  const { addReminder, permissionStatus } = useReminders();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);

  const handleMapClick = (latlng) => {
    setSelectedLocation(latlng);
    setIsModalOpen(true);
  };

  const handleAddReminder = (reminderData) => {
    addReminder(reminderData);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <header className="p-4 border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-10">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg">
              <Navigation className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">GeoRemind</h1>
          </div>
          <div className="flex items-center gap-4">
            {permissionStatus === 'denied' && (
              <span className="text-destructive text-sm font-medium">
                Location access denied
              </span>
            )}
            <button className="p-2 hover:bg-muted rounded-full transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Sidebar - Reminder List */}
        <div className="lg:col-span-1 space-y-6 order-2 lg:order-1">
          <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <MapPin className="w-5 h-5 text-accent" />
                Your Reminders
              </h2>
              <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                Auto-tracking
              </span>
            </div>
            <ReminderList />
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-xl p-4">
            <h3 className="font-medium text-primary mb-2">How it works</h3>
            <p className="text-sm text-muted-foreground">
              Click anywhere on the map to set a reminder. We'll notify you when you enter the radius of that location.
            </p>
          </div>
        </div>

        {/* Map Area */}
        <div className="lg:col-span-2 h-[500px] lg:h-auto rounded-xl overflow-hidden shadow-lg border border-border order-1 lg:order-2 relative group">
          <MapContainer onMapClick={handleMapClick} />
          <div className="absolute bottom-4 right-4 bg-card/80 backdrop-blur p-2 rounded-lg text-xs text-muted-foreground border border-border pointer-events-none">
            Click map to add reminder
          </div>
        </div>

      </main>

      <AddReminderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddReminder}
        location={selectedLocation}
      />
    </div>
  );
}

export default App;
