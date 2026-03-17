import React from 'react';

function ActivityStats(props) {

    if (!props.activities || props.activities.length === 0) {
        return (
            <div className="stat-box">
                <h4>Statistika</h4>
                <p className="weather-text">Ni še dovolj podatkov za statistiko. Dodaj aktivnosti!</p>
            </div>
        );
    }

    const totalMinutes = props.activities.reduce((sum, act) => sum + Number(act.duration || 0), 0);

    const categoryStats = props.activities.reduce((acc, act) => {
        const cat = act.category || 'Ostalo';
        acc[cat] = (acc[cat] || 0) + Number(act.duration || 0);
        return acc;
    }, {});

    const dailyStats = props.activities.reduce((acc, act) => {
        const date = act.date || 'Neznan datum';
        acc[date] = (acc[date] || 0) + Number(act.duration || 0);
        return acc;
    }, {});

    const formatTime = (mins) => {
        const h = Math.floor(mins / 60);
        const m = mins % 60;
        return h > 0 ? `${h}h ${m}min` : `${m} min`;
    };

    const formatDate = (dateString) => {
        if (!dateString || dateString === 'Neznan datum') return dateString;
        const [year, month, day] = dateString.split('-');
        return `${day}. ${month}. ${year}`;
    };

    const sortedDates = Object.keys(dailyStats).sort((a, b) => new Date(b) - new Date(a));

    return (
        <div className="stat-box scrollable-box">
            <div className="stat-header">
                <h4 className="stat-main-title">Analiza aktivnosti</h4>
            </div>

            <div className="stat-section">
                <h5 className="stat-subtitle">Skupni čas po kategorijah</h5>
                <div className="stat-pill-container">
                    {Object.entries(categoryStats).map(([category, minutes]) => (
                        <div key={category} className="stat-pill">
                            <span className="stat-pill-name">{category}</span>
                            <span className="stat-pill-time">{formatTime(minutes)}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="stat-section">
                <h5 className="stat-subtitle">Skupni čas po dnevih</h5>
                <div className="stat-list">
                    {sortedDates.map(date => (
                        <div key={date} className="stat-list-item">
                            <span className="stat-date-label">🗓️ {formatDate(date)}</span>
                            <span className="stat-value">{formatTime(dailyStats[date])}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ActivityStats;