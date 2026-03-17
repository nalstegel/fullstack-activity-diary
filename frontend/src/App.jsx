import { useState, useEffect } from 'react'
import './App.css'
import ActivityForm from './components/ActivityForm'
import ActivityList from './components/ActivityList'
import ActivityStats from './components/ActivityStats'
import SearchBar from './components/SearchBar'
import WeatherSuggestion from './components/WeatherSuggestion';

function App() {
  const [activities, setActivities] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingActivity, setEditingActivity] = useState(null);

  const url = "http://localhost:8080/api/activities";

  async function fetchData() {
    try {

      const fetchUrl = searchQuery 
        ? `${url}?search=${searchQuery}` 
        : url;

      const response = await fetch(fetchUrl);

      if(response.ok) {
        const data = await response.json();
        setActivities(data);
      }

    }
    catch (error) {
      console.error("Napaka pri nalaganju:", error);
    }
  }

  useEffect(() => {
    fetchData();
  }, [searchQuery]);

  async function postData(newActivity) {
    try {

      if (editingActivity) {

        await fetch(`${url}/${editingActivity.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newActivity),
        });

        setEditingActivity(null);

      } else {

        await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newActivity),
        });

      }
      fetchData();

    } catch (error) {
      console.error("Napaka pri shranjevanju:", error);
      alert("Napaka pri shranjevanju");
    }
  }

  async function deleteData(id) {
    try {
      const deleteUrl = `http://localhost:8080/api/activities/${id}`;

      const response = await fetch(deleteUrl, { method: 'DELETE' });

      if(response.ok) {
        fetchData();
      }

    } catch (error) {
      console.error("Napaka pri pošiljanju podatkov:", error);
    }
  }

  return (
    <div className="app-container">
      <WeatherSuggestion />

      <h1 className="app-title">Dnevnik aktivnosti</h1>

      <ActivityForm 
        onAdd={postData} 
        editingActivity={editingActivity} 
        setEditingActivity={setEditingActivity} 
      />

      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      
      <ActivityList 
        activities={activities} 
        onDelete={deleteData} 
        onEdit={setEditingActivity} 
        searchQuery={searchQuery}
      />

      <ActivityStats 
        activities={activities}
      />
      
    </div>
  )
}

export default App;
