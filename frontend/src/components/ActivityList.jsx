function ActivityList(props) {

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const [year, month, day] = dateString.split('-');
        return `${day}.${month}.${year}`; 
    };

    if(props.activities.length === 0) {
        if (props.searchQuery && props.searchQuery.trim() !== "") {
            return (
                <div className="empty-state">
                    <h3>Ni zadetkov</h3>
                    <p>Za iskalni niz "<strong>{props.searchQuery}</strong>" ni shranjene nobene aktivnosti.</p>
                </div>
            );
        }
        return (
            <div className="empty-state">
                <h3>Tvoj dnevnik je še prazen</h3>
                <p>Čas je za akcijo! Dodaj svojo prvo aktivnost zgoraj in začni slediti svojemu napredku.</p>
            </div>
        );
    } else {
        return (
            <div className="activities-grid">
                {props.activities.map((activity) => (
                    <div className="activity-card" key={activity.id}>
                        <h3>{activity.name}</h3>
                        <p>Opis: {activity.description}</p>
                        <p>Kategorija: {activity.category}</p>
                        <p>Datum: {formatDate(activity.date)}</p>
                        <p>Trajanje (min): {activity.duration}</p>

                        <div className="card-actions">
                            <button className="edit-btn" onClick={() => props.onEdit(activity)}>
                                Uredi
                            </button>
                            <button className="delete-btn" onClick={() => props.onDelete(activity.id)}>
                                Izbriši
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        )
    }
}

export default ActivityList;