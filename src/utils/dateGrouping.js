import { format, parseISO } from 'date-fns';

export const groupEntriesByMonth = (entries) => {
    const groups = {};

    entries.forEach(entry => {
        // Assuming entry.date is YYYY-MM-DD string
        const date = parseISO(entry.date);
        const monthKey = format(date, 'MMMM yyyy'); // e.g., "January 2026"

        if (!groups[monthKey]) {
            groups[monthKey] = [];
        }
        groups[monthKey].push(entry);
    });

    // Sort keys if needed (keys are strings, so sorting might strictly alphabetical, 
    // better to sort by date value of the key or rely on entries sort order)
    // Since entries come sorted from Firestore, groups created in order should be fine?
    // Use a proper Map or array of objects to guarantee order

    return Object.entries(groups).map(([month, entries]) => ({
        month,
        entries
    }));
};
