import { useState } from 'react';
import { useEntryForm } from '../hooks/useEntryForm';
import { addEntry } from '../services/firebase';
import { X } from 'lucide-react';

const LOCATIONS = [
    "Sukino BG Road",
    "Sukino HSR Layout",
    "Sukino Manyata",
    "Sukino Koramangala",
    "Sukino Nirvana",
    "Sukino Whitefield",
    "Sukino Cochin",
    "Sukino Coimbatore",
    "Other"
];

const MODES = ["Two Wheeler", "Bus", "Auto / Rapido"];

const EntryForm = ({ onClose, onEntryAdded }) => {
    const { formData, handleChange, resetForm, loading, setLoading } = useEntryForm();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const fromLocation = formData.from === 'Other' ? formData.otherFrom : formData.from;
        const toLocation = formData.to === 'Other' ? formData.otherTo : formData.to;

        if (!fromLocation || !toLocation) {
            alert("Please specify locations");
            setLoading(false);
            return;
        }

        try {
            await addEntry({
                date: formData.date,
                travelType: formData.travelType,
                from: fromLocation,
                to: toLocation,
                mode: formData.mode,
                kms: Number(formData.kms),
                amount: Number(formData.amount)
            });

            resetForm();
            if (onEntryAdded) onEntryAdded();
            if (onClose) onClose();

        } catch (error) {
            console.error("Firestore Error:", error);
            alert(`Error saving entry: ${error.message} \n\nCheck your browser console for details.`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="entry-form-overlay" style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center', // Centered modal
            justifyContent: 'center',
            zIndex: 1000
        }}>
            <div className="entry-form-card" style={{
                background: 'var(--card-bg)',
                width: '100%',
                maxWidth: '500px',
                padding: '1.5rem',
                borderRadius: '16px', // Full rounded corners
                maxHeight: '90vh',
                overflowY: 'auto',
                overflowX: 'hidden',
                position: 'relative',
                animation: 'slideUp 0.3s ease-out'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <h2>New Travel Entry</h2>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem' }}>
                        <X size={24} color="var(--text-color)" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {/* Date */}
                    <div className="form-group">
                        <label>Date</label>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                            style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--input-bg)', color: 'var(--text-color)' }}
                        />
                    </div>

                    {/* Travel Type */}
                    <div className="form-group">
                        <label>Travel Type</label>
                        <select name="travelType" value={formData.travelType} onChange={handleChange} style={inputStyle}>
                            <option value="Visit">Visit</option>
                            <option value="Tour">Tour</option>
                        </select>
                    </div>

                    {/* From Location */}
                    <div className="form-group">
                        <label>From</label>
                        <select name="from" value={formData.from} onChange={handleChange} style={inputStyle}>
                            {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                        </select>
                        {formData.from === 'Other' && (
                            <input
                                type="text"
                                name="otherFrom"
                                placeholder="Enter location"
                                value={formData.otherFrom}
                                onChange={handleChange}
                                required
                                style={{ ...inputStyle, marginTop: '0.5rem' }}
                            />
                        )}
                    </div>

                    {/* To Location */}
                    <div className="form-group">
                        <label>To</label>
                        <select name="to" value={formData.to} onChange={handleChange} style={inputStyle}>
                            {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                        </select>
                        {formData.to === 'Other' && (
                            <input
                                type="text"
                                name="otherTo"
                                placeholder="Enter location"
                                value={formData.otherTo}
                                onChange={handleChange}
                                required
                                style={{ ...inputStyle, marginTop: '0.5rem' }}
                            />
                        )}
                    </div>

                    {/* Mode */}
                    <div className="form-group">
                        <label>Mode</label>
                        <select name="mode" value={formData.mode} onChange={handleChange} style={inputStyle}>
                            {MODES.map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                    </div>

                    {/* KMs & Amount Row */}
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label>Distance (KM)</label>
                            <input
                                type="number"
                                name="kms"
                                value={formData.kms}
                                onChange={handleChange}
                                required
                                step="0.1"
                                placeholder="Enter KMs"
                                style={inputStyle}
                            />
                        </div>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label>Amount (₹)</label>
                            <input
                                type="number"
                                name="amount"
                                value={formData.amount}
                                onChange={handleChange}
                                required
                                readOnly={formData.mode === 'Two Wheeler'}
                                placeholder="0"
                                style={{ ...inputStyle, opacity: formData.mode === 'Two Wheeler' ? 0.7 : 1 }}
                            />
                        </div>
                    </div>

                    <button type="submit" disabled={loading} style={{
                        marginTop: '1rem',
                        padding: '1rem',
                        background: 'var(--primary-color)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                    }}>
                        {loading ? 'Saving...' : 'Save Entry'}
                    </button>
                    <div style={{ height: '20px' }}></div>
                </form>
            </div>
        </div>
    );
};

const inputStyle = {
    width: '100%',
    padding: '0.8rem',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
    background: 'var(--input-bg)',
    color: 'var(--text-color)',
    fontSize: '1rem'
};

export default EntryForm;
