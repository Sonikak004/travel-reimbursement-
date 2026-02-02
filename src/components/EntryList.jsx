import { format, parseISO } from 'date-fns';
import { formatCurrency } from '../utils/currency';
import { groupEntriesByMonth } from '../utils/dateGrouping';
import StatsCard from './StatsCard';
import { Trash2, Download } from 'lucide-react';
import { generatePDF } from '../utils/pdfGenerator';

const EntryList = ({ entries, onDelete }) => {
    if (entries.length === 0) {
        return <p style={{ textAlign: 'center', margin: '2rem 0', opacity: 0.6 }}>No entries found.</p>;
    }

    const grouped = groupEntriesByMonth(entries);
    let grandTotal = 0;

    const handleDownload = async (month, monthEntries) => {
        try {
            await generatePDF(monthEntries, month);
        } catch (error) {
            console.error("PDF Export Error:", error);
            alert("Failed to generate PDF. Check console.");
        }
    };

    return (
        <div className="entry-list">
            {grouped.map(({ month, entries: monthEntries }) => {
                const monthTotal = monthEntries.reduce((sum, e) => sum + Number(e.amount || 0), 0);
                grandTotal += monthTotal;

                return (
                    <div key={month} className="month-group" style={{ marginBottom: '2rem' }}>
                        <h2 style={{
                            borderBottom: '1px solid var(--border-color)',
                            paddingBottom: '0.5rem',
                            marginBottom: '1rem',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span>{month}</span>
                                <button
                                    onClick={() => handleDownload(month, monthEntries)}
                                    title="Download Month PDF"
                                    style={{
                                        background: 'var(--card-bg)',
                                        border: '1px solid var(--border-color)',
                                        padding: '0.4rem',
                                        borderRadius: '50%',
                                        cursor: 'pointer',
                                        color: 'var(--primary-color)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}
                                >
                                    <Download size={16} />
                                </button>
                            </div>
                            <span style={{ fontSize: '1rem', color: 'var(--primary-color)' }}>
                                {formatCurrency(monthTotal)}
                            </span>
                        </h2>

                        <div className="entries-grid" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {monthEntries.map(entry => (
                                <div key={entry.id} className="entry-card" style={{
                                    background: 'var(--card-bg)',
                                    padding: '0.75rem',
                                    borderRadius: '8px',
                                    border: '1px solid var(--border-color)',
                                    position: 'relative',
                                    textAlign: 'left'
                                }}>
                                    {/* Row 1: Route */}
                                    <div style={{ fontWeight: '600', marginBottom: '0.25rem', fontSize: '1rem', paddingRight: '20px' }}>
                                        {entry.from} → {entry.to}
                                    </div>

                                    {/* Row 2: Metadata */}
                                    <div style={{
                                        fontSize: '0.85rem',
                                        opacity: 0.8,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        flexWrap: 'wrap'
                                    }}>
                                        <span>{format(parseISO(entry.date), 'dd MMM')}</span>
                                        <span>•</span>
                                        <span>{entry.mode}</span>
                                        <span>•</span>
                                        <span>{entry.kms} km</span>
                                        <span>•</span>
                                        <span style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>
                                            {formatCurrency(Number(entry.amount))}
                                        </span>
                                    </div>

                                    <button
                                        onClick={() => {
                                            if (confirm('Delete this entry?')) onDelete(entry.id);
                                        }}
                                        style={{
                                            position: 'absolute',
                                            top: '0.75rem',
                                            right: '0.75rem',
                                            background: 'none',
                                            border: 'none',
                                            color: '#666',
                                            padding: 0,
                                            cursor: 'pointer',
                                        }}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            })}

            <div style={{ marginTop: '2rem', borderTop: '2px solid var(--border-color)', paddingTop: '1rem' }}>
                <StatsCard title="Grand Total Reimbursement" amount={grandTotal} highlight />
            </div>
        </div >
    );
};

export default EntryList;
