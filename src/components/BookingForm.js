import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './BookingForm.css';

const API_URL = 'http://localhost:8000';

const BookingForm = ({ hotels, rooms, getCityName, currentUser, onBookingSuccess }) => {
  const [formData, setFormData] = useState({
    hotel: '',
    room: '',
    check_in_date: '',
    check_out_date: '',
    user: currentUser?.id || ''
  });
  const [availableRooms, setAvailableRooms] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (formData.hotel) {
      const filteredRooms = rooms.filter(room => 
        room.hotel === parseInt(formData.hotel) && 
        room.room_booking === 'available'
      );
      setAvailableRooms(filteredRooms);
      setFormData(prev => ({ ...prev, room: '' }));
    } else {
      setAvailableRooms([]);
    }
  }, [formData.hotel, rooms]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!currentUser) {
      setMessage('❌ Пожалуйста, войдите в систему');
      return;
    }

    setIsSubmitting(true);
    setMessage('');

    try {
      const bookingData = {
        ...formData,
        user: currentUser.id,
        hotel: parseInt(formData.hotel),
        room: parseInt(formData.room)
      };

      await axios.post(`${API_URL}/bookings/`, bookingData);
      setMessage('✅ Бронирование успешно создано!');
      
      setFormData({
        hotel: '',
        room: '',
        check_in_date: '',
        check_out_date: '',
        user: currentUser.id
      });
      setAvailableRooms([]);
      
      if (onBookingSuccess) {
        onBookingSuccess();
      }
    } catch (error) {
      console.error('Booking error:', error);
      setMessage('❌ Ошибка при создании бронирования');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getRoomStatusText = (status) => {
    const statuses = {
      'available': 'Свободен',
      'occupied': 'Занят', 
      'reserved': 'Забронирован'
    };
    return statuses[status] || status;
  };

  return (
    <div className="booking-form-container">
      <h2>📅 Забронировать номер</h2>
      
      {!currentUser && (
        <div className="warning-message">
          ⚠️ Для бронирования необходимо войти в систему
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="booking-form">
        <div className="form-group">
          <label>Отель:</label>
          <select
            name="hotel"
            value={formData.hotel}
            onChange={handleChange}
            required
            disabled={!currentUser}
          >
            <option value="">Выберите отель</option>
            {hotels.map(hotel => (
              <option key={hotel.id} value={hotel.id}>
                {hotel.hotel_name} - {getCityName(hotel.city)}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Номер:</label>
          <select
            name="room"
            value={formData.room}
            onChange={handleChange}
            required
            disabled={!formData.hotel || !currentUser}
          >
            <option value="">Выберите номер</option>
            {availableRooms.map(room => (
              <option key={room.id} value={room.id}>
                №{room.room_number} - {room.room_price} сом
              </option>
            ))}
          </select>
          {formData.hotel && availableRooms.length === 0 && (
            <div className="no-rooms-message">
              Нет свободных номеров в выбранном отеле
            </div>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Дата заезда:</label>
            <input
              type="date"
              name="check_in_date"
              value={formData.check_in_date}
              onChange={handleChange}
              required
              disabled={!currentUser}
            />
          </div>

          <div className="form-group">
            <label>Дата выезда:</label>
            <input
              type="date"
              name="check_out_date"
              value={formData.check_out_date}
              onChange={handleChange}
              required
              disabled={!currentUser}
            />
          </div>
        </div>

        {formData.room && (
          <div className="selected-room-info">
            <h4>Выбранный номер:</h4>
            {availableRooms
              .filter(room => room.id === parseInt(formData.room))
              .map(room => (
                <div key={room.id} className="room-details">
                  <p><strong>Номер:</strong> {room.room_number}</p>
                  <p><strong>Цена:</strong> {room.room_price} сом/ночь</p>
                  <p><strong>Статус:</strong> {getRoomStatusText(room.room_booking)}</p>
                  {room.room_description && (
                    <p><strong>Описание:</strong> {room.room_description}</p>
                  )}
                </div>
              ))
            }
          </div>
        )}

        <button 
          type="submit" 
          className="submit-btn"
          disabled={isSubmitting || !currentUser}
        >
          {isSubmitting ? 'Бронируем...' : 'Забронировать'}
        </button>

        {message && <div className="message">{message}</div>}
      </form>
    </div>
  );
};

export default BookingForm;