import { useState, useEffect } from 'react';

function WeatherSuggestion() {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Klic na Open-Meteo API za koordinate Ljubljane
        const fetchWeather = async () => {
            try {
                const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=46.05&longitude=14.50&current_weather=true');
                const data = await response.json();
                setWeather(data.current_weather);
                setLoading(false);
            } catch (error) {
                console.error("Napaka pri pridobivanju vremena:", error);
                setLoading(false);
            }
        };
        
        fetchWeather();
    }, []);

    if (loading) {
        return (
            <div className="weather-box">
                <p>Nalagam vremenske podatke...</p>
            </div>
        );
    }

    if (!weather) return null;

    let suggestion = "";
    let emoji = "";

    if (weather.is_day === 0) {
        emoji = "🌙";
        suggestion = "Zunaj je že tema. Odličen čas za ogled serije, sproščanje ali miren sprehod pod zvezdami.";
    } else {
    if (weather.weathercode <= 3) {
            emoji = "☀️";
            if (weather.temperature > 15) {
                suggestion = "Zunaj je toplo in lepo! Popoln dan za tek, kolesarjenje ali pohod v hribe.";
            } else {
                suggestion = "Zunaj je jasno, a hladno. Obleci se toplo in pojdi na hiter sprehod!";
            }
        } else if (weather.weathercode > 3 && weather.weathercode <= 69) {
            emoji = "🌧️";
            suggestion = "Zunaj je mokro in turobno. Odličen čas za fitnes, pospravljanje ali učenje programiranja!";
        } else {
            emoji = "❄️";
            suggestion = "Zunaj je sneg ali so ekstremne razmere! Skuhaj si čaj in naredi dober domač trening.";
        }
    }

    return (
        <div className="weather-box">
            <div className="weather-header">
                <span className="weather-emoji">{emoji}</span>
                <h4>
                    Trenutno v Ljubljani: {weather.temperature}°C
                </h4>
            </div>
            <p className="weather-text">{suggestion}</p>
        </div>
    );
}

export default WeatherSuggestion;