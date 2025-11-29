import React from 'react';
import { useReminders } from '../context/ReminderContext';
import { Trash2, CheckCircle, Circle, MapPin } from 'lucide-react';
import { cn } from '../lib/utils';

const ReminderList = () => {
    const { reminders, deleteReminder, toggleReminder } = useReminders();

    if (reminders.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                <MapPin className="w-12 h-12 mb-4 opacity-50" />
                <p>No reminders set.</p>
                <p className="text-sm">Click on the map to add one.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {reminders.map(reminder => (
                <div
                    key={reminder.id}
                    className={cn(
                        "flex items-center justify-between p-4 rounded-lg border border-border bg-card transition-all hover:shadow-md",
                        reminder.completed && "opacity-60 bg-muted/50"
                    )}
                >
                    <div className="flex items-center gap-3 flex-1">
                        <button
                            onClick={() => toggleReminder(reminder.id)}
                            className="text-primary hover:text-primary/80 transition-colors"
                        >
                            {reminder.completed ? <CheckCircle className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                        </button>
                        <div>
                            <h3 className={cn("font-semibold", reminder.completed && "line-through")}>{reminder.title}</h3>
                            <p className="text-sm text-muted-foreground">{reminder.description}</p>
                            <p className="text-xs text-muted-foreground mt-1">Radius: {reminder.radius}m</p>
                        </div>
                    </div>
                    <button
                        onClick={() => deleteReminder(reminder.id)}
                        className="p-2 text-destructive hover:bg-destructive/10 rounded-full transition-colors"
                    >
                        <Trash2 className="w-5 h-5" />
                    </button>
                </div>
            ))}
        </div>
    );
};

export default ReminderList;
