import React from 'react';
import './HotelList.css';

const HotelList = ({ hotels, getCityName, getAvailableRooms }) => {
  const renderStars = (stars) => {
    return '⭐'.repeat(stars);
  };

  if (!hotels || hotels.length === 0) {
    return (
      <div className="hotel-list">
        <h2>🏨 Наши отели в Кыргызстане</h2>
        <div className="no-data">Отели загружаются...</div>
      </div>
    );
  }

  return (
    <div className="hotel-list">
      <h2>🏨 Наши отели в Кыргызстане</h2>
      <div className="hotels-grid">
        {hotels.map(hotel => {
          const availableRooms = getAvailableRooms(hotel.id);
          const minPrice = availableRooms.length > 0 
            ? Math.min(...availableRooms.map(room => parseFloat(room.price)))
            : null;

          return (
            <div key={hotel.id} className="hotel-card">
              <div className="hotel-image">
                <div className="image-placeholder">🏨</div>
                <div className="hotel-stars">
                  {renderStars(hotel.hotel_stars)}
                </div>
              </div>
              <div className="hotel-info">
                <h3>{hotel.hotel_name}</h3>
                <p className="hotel-address">📍 {hotel.hotel_address}</p>
                <p className="hotel-city">🏙️ {getCityName(hotel.city)}</p>
                <p className="hotel-description">
                  {hotel.hotel_description}
                </p>
                <div className="hotel-details">
                  {minPrice && (
                    <div className="hotel-price">
                      от {minPrice} сом/ночь
                    </div>
                  )}
                  <div className="available-rooms">
                    {availableRooms.length} свободных номеров
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HotelList;