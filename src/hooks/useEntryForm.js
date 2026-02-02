import { useState, useEffect } from 'react';
import { format } from 'date-fns';

const DEFAULT_KMS = {
    'Sukino Whitefield': 25,
    'Sukino Nirvana': 19,
    'Sukino HSR Layout': 6.9,
    'Sukino Manyata': 23,
    'Sukino Koramangala': 7.7
};

const INITIAL_STATE = {
    date: format(new Date(), 'yyyy-MM-dd'),
    travelType: 'Visit',
    from: 'Sukino BG Road',
    to: 'Sukino Whitefield', // Fixed to match dropdown option
    mode: 'Two Wheeler',
    kms: '',
    amount: '',
    otherFrom: '',
    otherTo: ''
};

export const useEntryForm = (onSubmitSuccess) => {
    const [formData, setFormData] = useState(INITIAL_STATE);
    const [loading, setLoading] = useState(false);

    // Auto-fill KMs based on route
    useEffect(() => {
        if (formData.mode !== 'Two Wheeler') return;

        // Only apply if From is Sukino BG Road
        if (formData.from === 'Sukino BG Road') {
            const defaultKm = DEFAULT_KMS[formData.to];
            if (defaultKm) {
                setFormData(prev => ({
                    ...prev,
                    kms: defaultKm,
                    amount: (defaultKm * 7.5).toFixed(2)
                }));
            } else {
                // If not in default list, clear it (as per requirement)
                // Check if we switched to a non-default route
                setFormData(prev => ({
                    ...prev,
                    kms: '',
                    amount: ''
                }));
            }
        } else {
            // If From is not BG Road, clear KMs
            setFormData(prev => ({
                ...prev,
                kms: '',
                amount: ''
            }));
        }
    }, [formData.from, formData.to, formData.mode]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const newData = { ...prev, [name]: value };

            // Auto-calculate amount for Two Wheeler (Manual Override)
            if (newData.mode === 'Two Wheeler' && name === 'kms') {
                const kms = parseFloat(value) || 0;
                newData.amount = (kms * 7.5).toFixed(2);
            }

            // Reset amount if switching mode to Two Wheeler (Handled by useEffect now for routes, but good for safety)
            // Actually, useEffect handles the Mode change for routes perfectly.
            // For manual "Bus" -> "Two Wheeler" on a custom route, useEffect will clear it.
            // For "Two Wheeler" -> "Bus", we should probably clear amount?
            if (name === 'mode' && value !== 'Two Wheeler') {
                newData.amount = '';
                newData.kms = ''; // Also clear KMs for manual entry modes
            }

            return newData;
        });
    };

    const resetForm = () => {
        setFormData({
            ...INITIAL_STATE,
            date: formData.date // Keep current date selection convenience
        });
    };

    return { formData, handleChange, resetForm, loading, setLoading, setFormData };
};
