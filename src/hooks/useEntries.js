import { useState, useEffect } from 'react';
import { getEntries, deleteEntry as deleteEntryService } from '../services/firebase';

export const useEntries = () => {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchEntries = async () => {
        try {
            setLoading(true);
            const data = await getEntries();
            setEntries(data);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    const deleteEntry = async (id) => {
        try {
            await deleteEntryService(id);
            setEntries(prev => prev.filter(e => e.id !== id));
        } catch (err) {
            console.error("Failed to delete", err);
            alert("Failed to delete entry");
        }
    };

    useEffect(() => {
        fetchEntries();
    }, []);

    return { entries, loading, error, refresh: fetchEntries, deleteEntry };
};
