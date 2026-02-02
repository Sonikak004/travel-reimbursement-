import { formatCurrency } from '../utils/currency';

const StatsCard = ({ title, amount, highlight = false }) => {
    return (
        <div className={`stats-card ${highlight ? 'highlight' : ''}`} style={{
            background: 'var(--card-bg)',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1rem',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            border: highlight ? '1px solid var(--primary-color)' : '1px solid var(--border-color)',
            color: 'var(--text-color)'
        }}>
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', opacity: 0.8 }}>{title}</h3>
            <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold' }}>
                {formatCurrency(amount)}
            </p>
        </div>
    );
};

export default StatsCard;
