import { useState } from 'react'
import { Plus } from 'lucide-react'; // Removed Download
import EntryList from './components/EntryList';
import EntryForm from './components/EntryForm';
import { useEntries } from './hooks/useEntries';
import './styles/global.css'

function App() {
    const { entries, loading, error, refresh, deleteEntry } = useEntries();
    const [showForm, setShowForm] = useState(false);
    const [showHistory, setShowHistory] = useState(false);

    return (
        <div className="app-container" style={{ paddingBottom: '80px' }}>
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem',
                padding: '1rem 0',
                borderBottom: '1px solid var(--border-color)'
            }}>
                <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Travel Claims</h1>
            </header>

            {/* Stats Summary always visible */}
            {!loading && !error && entries.length > 0 && (
                <div style={{ marginBottom: '2rem' }}>
                    <div style={{
                        background: 'var(--card-bg)',
                        padding: '1.5rem',
                        borderRadius: '12px',
                        border: '1px solid var(--border-color)',
                        textAlign: 'center'
                    }}>
                        <p style={{ margin: 0, opacity: 0.7 }}>Total Claims Recorded</p>
                        <h2 style={{ margin: '0.5rem 0', fontSize: '2.5rem', color: 'var(--primary-color)' }}>
                            {entries.length}
                        </h2>
                        <button
                            onClick={() => setShowHistory(!showHistory)}
                            style={{
                                background: 'transparent',
                                border: '1px solid var(--primary-color)',
                                color: 'var(--primary-color)',
                                padding: '0.5rem 1rem',
                                borderRadius: '20px',
                                cursor: 'pointer',
                                marginTop: '0.5rem',
                                fontWeight: 'bold'
                            }}
                        >
                            {showHistory ? "Hide Past Claims" : "View Past Claims"}
                        </button>
                    </div>
                </div>
            )}

            {loading ? (
                <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                    <div className="spinner"></div>
                    <p>Loading entries...</p>
                </div>
            ) : error ? (
                <div style={{ color: 'red', textAlign: 'center', padding: '1rem', border: '1px solid red', borderRadius: '8px', margin: '1rem' }}>
                    <strong>Error loading data:</strong><br />
                    {error.message || JSON.stringify(error)}
                </div>
            ) : showHistory ? (
                <EntryList entries={entries} onDelete={deleteEntry} />
            ) : null}

            {/* Floating Action Button */}
            <button
                onClick={() => setShowForm(true)}
                style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'var(--primary-color)',
                    color: 'white',
                    border: 'none',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 100
                }}
            >
                <Plus size={32} />
            </button>

            {showForm && (
                <EntryForm
                    onClose={() => setShowForm(false)}
                    onEntryAdded={() => {
                        refresh();
                        setShowForm(false);
                    }}
                />
            )}
        </div>
    )
}

export default App
