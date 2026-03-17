import { useState, useEffect } from 'react';

function ActivityForm(props) {
    const initialFormState = {
        name: '',
        description: '',
        category: '',
        date: '',
        duration: ''
    };
    const [formData, setFormData] = useState(initialFormState);

    useEffect(() => {
        if (props.editingActivity) {
            setFormData(props.editingActivity);
        } else {
            setFormData(initialFormState);
        }
    }, [props.editingActivity]);
    
    function handleChange (event) {
        setFormData({ ...formData, [event.target.name]: event.target.value });
    };

    function handleSubmit (event) {
        event.preventDefault();

        if(formData.name.trim() === "") {
            alert("Ime aktivnosti je obvezno polje!");
            return;
        }
        if(formData.category.trim() === "") {
            alert("Kategorija aktivnosti je obvezno polje!");
            return;
        }
        if(formData.duration <= 0) {
            alert("Trajanje aktivnosti mora biti daljše od 0 minut.");
            return;
        }

        props.onAdd(formData);

        if (!props.editingActivity) {
            setFormData(initialFormState);
        }
    }

    const handleCancel = () => {
        props.setEditingActivity(null);
    };
    
    return(
        <form onSubmit={handleSubmit}>
            <div>
                <label>Ime aktivnosti:</label>
                <input 
                    type="text" 
                    name="name"
                    value={formData.name} 
                    onChange={handleChange} 
                    required
                />
            </div>
            <div>
                <label>Opis:</label>
                <input 
                    type="text" 
                    name="description" 
                    value={formData.description} 
                    onChange={handleChange} 
                />
            </div>
            <div>
                <label>Kategorija:</label>
                <select 
                    name="category" 
                    value={formData.category} 
                    onChange={handleChange} 
                    required
                >
                    <option value="" disabled>-- Izberi kategorijo --</option>
                    <option value="Šport">Šport</option>
                    <option value="Učenje">Učenje</option>
                    <option value="Delo">Delo</option>
                    <option value="Prosti čas">Prosti čas</option>
                    <option value="Gospodinjstvo">Gospodinjstvo</option>
                </select>
            </div>
            <div>
                <label>Datum:</label>
                <input 
                    type="date" 
                    name="date" 
                    value={formData.date} 
                    onChange={handleChange} 
                    required
                />
            </div>
            <div>
                <label>Trajanje (v min):</label>
                <input 
                    type="number" 
                    name="duration" 
                    value={formData.duration} 
                    onChange={handleChange} 
                    required
                />
            </div>
            <div className="form-actions">
                <button type="submit" className="btn-submit">
                {props.editingActivity ? 'Posodobi aktivnost' : 'Dodaj aktivnost'}
                </button>
                
                {props.editingActivity && (
                <button type="button" className="btn-cancel" onClick={handleCancel}>
                    Prekliči
                </button>
                )}
            </div>
        </form>
    )
}

export default ActivityForm;

