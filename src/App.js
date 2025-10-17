import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import HotelList from './components/HotelList';
import BookingForm from './components/BookingForm';
import BookingList from './components/BookingList';

const API_URL = 'http://127.0.0.1:8000/';

function App() {
  const [activeTab, setActiveTab] = useState('hotels');
  const [hotels, setHotels] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [cities, setCities] = useState([]);
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    fetchHotels();
    fetchRooms();
    fetchCities();
    fetchCountries();
    // В реальном приложении здесь бы была аутентификация
    setCurrentUser({
      id: 1,
      first_name: 'Гость',
      last_name: 'Пользователь'
    });
  }, []);

  const fetchHotels = async () => {
    try {
      const response = await axios.get(`${API_URL}/hotel/`);
      setHotels(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching hotels:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRooms = async () => {
    try {
      const response = await axios.get(`${API_URL}/room/`);
      setRooms(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    }
  };

  const fetchCities = async () => {
    try {
      const response = await axios.get(`${API_URL}/city/`);
      setCities(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching cities:', error);
    }
  };

  const fetchCountries = async () => {
    try {
      const response = await axios.get(`${API_URL}/country/`);
      setCountries(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching countries:', error);
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API_URL}/bookings/`);
      setBookings(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const getCityName = (cityId) => {
    const city = cities.find(c => c.id === cityId);
    return city ? city.city_name : 'Город';
  };

  const getCountryName = (countryId) => {
    const country = countries.find(c => c.id === countryId);
    return country ? country.country_name : 'Страна';
  };

  const getAvailableRooms = (hotelId) => {
    return rooms.filter(room => 
      room.hotel === hotelId && room.room_booking === 'available'
    );
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Загрузка отелей...</div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🏨 Отели Кыргызстана</h1>
        <div className="user-info">
          {currentUser && (
            <span>Добро пожаловать, {currentUser.first_name}!</span>
          )}
        </div>
        <nav className="nav-tabs">
          <button 
            className={activeTab === 'hotels' ? 'active' : ''}
            onClick={() => setActiveTab('hotels')}
          >
            Отели
          </button>
          <button 
            className={activeTab === 'book' ? 'active' : ''}
            onClick={() => setActiveTab('book')}
          >
            Забронировать
          </button>
          <button 
            className={activeTab === 'bookings' ? 'active' : ''}
            onClick={() => {
              setActiveTab('bookings');
              fetchBookings();
            }}
          >
            Мои бронирования
          </button>
        </nav>
      </header>

      <main className="main-content">
        {activeTab === 'hotels' && (
          <HotelList 
            hotels={hotels} 
            getCityName={getCityName}
            getCountryName={getCountryName}
            getAvailableRooms={getAvailableRooms}
          />
        )}
        {activeTab === 'book' && (
          <BookingForm 
            hotels={hotels} 
            rooms={rooms}
            getCityName={getCityName}
            currentUser={currentUser}
            onBookingSuccess={fetchBookings}
          />
        )}
        {activeTab === 'bookings' && (
          <BookingList 
            bookings={bookings} 
            getCityName={getCityName}
          />
        )}
      </main>
    </div>
  );
}

export default App;