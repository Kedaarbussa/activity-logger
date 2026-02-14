import React from 'react';
import { format } from 'date-fns';

const ActivityItem = ({ entry }) => {
    // Format: (10:30 PM)—Activity text
    const timeString = format(new Date(entry.timestamp), 'h:mm a');

    return (
        <div style={{
            marginBottom: '1rem',
            fontSize: '1.1rem',
            lineHeight: '1.6',
            fontFamily: 'var(--font-serif)',
            display: 'flex',
            alignItems: 'baseline'
        }}>
            <span style={{
                fontWeight: 'bold',
                minWidth: '100px',
                marginRight: '0.5rem',
                color: 'var(--secondary-text)',
                fontSize: '0.95em'
            }}>
                ({timeString})
            </span>
            <span style={{ color: 'var(--text-color)' }}>
                — {entry.text}
            </span>
        </div>
    );
};

export default ActivityItem;
