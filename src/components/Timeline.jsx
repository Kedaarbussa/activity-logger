import React from 'react';
import { format, isToday, isYesterday } from 'date-fns';
import ActivityItem from './ActivityItem';

const Timeline = ({ entries }) => {
    // Group entries by date
    const groupedEntries = entries.reduce((acc, entry) => {
        const dateKey = format(new Date(entry.timestamp), 'yyyy-MM-dd');
        if (!acc[dateKey]) acc[dateKey] = [];
        acc[dateKey].push(entry);
        return acc;
    }, {});

    // Sort dates descending (newest first)
    const sortedDates = Object.keys(groupedEntries).sort((a, b) => new Date(b) - new Date(a));

    const getHeaderDate = (dateStr) => {
        const date = new Date(dateStr);
        if (isToday(date)) return 'Today';
        if (isYesterday(date)) return 'Yesterday';
        return format(date, 'EEEE, MMMM do, yyyy');
    };

    return (
        <div style={{ marginTop: '2rem' }}>
            {sortedDates.map(dateKey => (
                <div key={dateKey} style={{ marginBottom: '3rem' }}>
                    <h2 style={{
                        fontSize: '1.5rem',
                        marginBottom: '1rem',
                        color: 'var(--accent-color)',
                        borderBottom: '1px dashed var(--border-color)',
                        paddingBottom: '0.5rem'
                    }}>
                        {getHeaderDate(dateKey)}
                    </h2>
                    <div>
                        {groupedEntries[dateKey].map(entry => (
                            <ActivityItem key={entry.id} entry={entry} />
                        ))}
                    </div>
                </div>
            ))}
            {entries.length === 0 && (
                <p style={{ textAlign: 'center', color: 'var(--secondary-text)', fontStyle: 'italic' }}>
                    Start your 10-year journey today. Log your first activity above.
                </p>
            )}
        </div>
    );
};

export default Timeline;
