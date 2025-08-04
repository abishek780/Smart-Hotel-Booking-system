import { Link, useNavigate } from 'react-router-dom'
import { Star, MapPin, Wifi, Snowflake, Users, Coffee } from 'lucide-react'
import './HotelCard.css'

const HotelCard = ({ hotel }) => {
  const navigate = useNavigate();
  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} size={16} className="star filled" />)
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" size={16} className="star half" />)
    }

    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} size={16} className="star empty" />)
    }

    return stars
  }

  const getAmenityIcon = (amenity) => {
    switch (amenity.toLowerCase()) {
      case 'wifi':
        return <Wifi size={16} />
      case 'ac':
        return <Snowflake size={16} />
      case 'pool':
        return <Coffee size={16} />
      default:
        return <Users size={16} />
    }
  }

  const handleInstantBook = () => {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newBooking = {
      id: Date.now(),
      hotelId: hotel.id,
      hotelName: hotel.name || 'Hotel',
      hotelLocation: hotel.location || 'Location',
      checkIn: '12:00 PM',
      checkOut: '10:00 AM',
      guests: 1,
      rooms: 1,
      guestName: 'Ctaer Piller',
      guestEmail: 'demo@example.com',
      guestPhone: '1234567890',
      specialRequests: '',
      totalPrice: hotel.price || 0,
      bookingDate: now.toISOString(),
      status: 'confirmed'
    };
    bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    navigate('/my-bookings');
  }

  return (
    <div className="hotel-card card">
      <div className="hotel-image-container">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="hotel-image"
          loading="lazy"
        />
        <div className="hotel-price">
          <span className="price-amount">${hotel.price}</span>
          <span className="price-period">per night</span>
        </div>
      </div>

      <div className="hotel-content">
        <div className="hotel-header">
          <h3 className="hotel-name">{hotel.name}</h3>
          <div className="hotel-rating">
            {renderStars(hotel.rating)}
            <span className="rating-text">{hotel.rating}</span>
          </div>
        </div>

        <div className="hotel-location">
          <MapPin size={16} />
          <span>{hotel.location}</span>
        </div>

        <p className="hotel-description">{hotel.description}</p>

        <div className="hotel-amenities">
          <h4>Amenities</h4>
          <div className="amenities-list">
            {hotel.amenities.slice(0, 4).map((amenity, index) => (
              <span key={index} className="amenity-tag">
                {getAmenityIcon(amenity)}
                {amenity}
              </span>
            ))}
            {hotel.amenities.length > 4 && (
              <span className="amenity-tag more">
                +{hotel.amenities.length - 4} more
              </span>
            )}
          </div>
        </div>

        <div className="hotel-actions">
          <Link to={`/hotel/${hotel.id}`} className="btn btn-primary">
            View Details
          </Link>
          <button className="btn btn-outline" onClick={handleInstantBook}>
            Book Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default HotelCard 