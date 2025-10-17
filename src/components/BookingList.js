import React from 'react';
import './BookingList.css';

const BookingList = ({ bookings, getCityName }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ru-RU');
  };

  if (!bookings || bookings.length === 0) {
    return (
      <div className="booking-list">
        <h2>📋 Мои бронирования</h2>
        <div className="no-bookings">
          <p>У вас пока нет бронирований</p>
          <p>Перейдите на вкладку "Забронировать" чтобы создать новое бронирование</p>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-list">
      <h2>📋 Мои бронирования</h2>
      <div className="bookings-container">
        {bookings.map(booking => (
          <div key={booking.id} className="booking-card">
            <div className="booking-info">
              <h3>{booking.hotel?.hotel_name || 'Отель'}</h3>
              <p><strong>Номер:</strong> {booking.room?.room_number || 'Номер'}</p>
              <p><strong>Город:</strong> {getCityName(booking.hotel?.city)}</p>
              <p><strong>Заезд:</strong> {formatDate(booking.check_in_date)}</p>
              <p><strong>Выезд:</strong> {formatDate(booking.check_out_date)}</p>
              <p><strong>Цена:</strong> {booking.room?.room_price || ''} сом</p>
            </div>
            <div className="booking-status">
              <span className="status active">Активно</span>
              <button className="cancel-btn">Отменить</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingList;