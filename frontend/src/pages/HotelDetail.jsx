import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Star, MapPin, Clock, Users, Wifi, Snowflake, Coffee, Phone, Mail, Calendar, User, CreditCard, CheckCircle } from 'lucide-react'
import { hotelAPI } from '../services/api'
import './HotelDetail.css'

const HotelDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [hotel, setHotel] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1,
    rooms: 1,
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    specialRequests: ''
  })
  const [bookingLoading, setBookingLoading] = useState(false)
  const [bookingSuccess, setBookingSuccess] = useState(false)

  // DEMO DATA (always shown)
  // Determine demo hotel name and location based on hotel id
  let demoHotelName = 'Kathmandu Grand Hotel';
  let demoLocation = 'Kathmandu, Budhanilkantha';
  if (id === '2') {
    demoHotelName = 'Syambhunath';
    demoLocation = 'Lazimpath';
  } else if (id === '3') {
    demoHotelName = 'Yak and Yeti';
    demoLocation = 'Pashupatinath Temple';
  }
  const demoRooms = [
    { name: 'Deluxe Room', price: 40 },
    { name: 'Executive Room', price: 50 },
    { name: 'Family Room', price: 35 },
    { name: 'Presidential Suite', price: 100 }
  ];
  const demoAmenities = ['AC', 'Wifi', 'Pool', 'Park'];
  const demoCheckIn = '12:00-2:00 PM';
  const demoCheckOut = '10:00-12:00 PM';

  useEffect(() => {
    fetchHotelDetails()
  }, [id])

  const fetchHotelDetails = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await hotelAPI.getHotelById(id)
      setHotel(response.data)
    } catch (error) {
      console.error('Error fetching hotel details:', error)
      setError('Failed to load hotel details')
    } finally {
      setLoading(false)
    }
  }

  const handleBookNow = () => {
    // Instantly book with demo data and redirect to My Bookings
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const newBooking = {
      id: Date.now(),
      hotelId: id,
      hotelName: demoHotelName,
      hotelLocation: demoLocation,
      checkIn: demoCheckIn,
      checkOut: demoCheckOut,
      guests: 1,
      rooms: 1,
      guestName: 'Demo User',
      guestEmail: 'demo@example.com',
      guestPhone: '1234567890',
      specialRequests: '',
      totalPrice: demoRooms[0].price,
      bookingDate: new Date().toISOString(),
      status: 'confirmed'
    };
    bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    navigate('/my-bookings');
  }

  const handleBookingSubmit = async (e) => {
    e.preventDefault()
    setBookingLoading(true)

    try {
      // Simulate booking API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Save booking to localStorage for demo
      const bookings = JSON.parse(localStorage.getItem('bookings') || '[]')
      const newBooking = {
        id: Date.now(),
        hotelId: hotel.id,
        hotelName: demoHotelName, // use displayed name
        hotelLocation: demoLocation, // use displayed location
        ...bookingData,
        totalPrice: hotel.price * bookingData.rooms * getDaysBetween(bookingData.checkIn, bookingData.checkOut),
        bookingDate: new Date().toISOString(),
        status: 'confirmed'
      }
      
      bookings.push(newBooking)
      localStorage.setItem('bookings', JSON.stringify(bookings))
      
      setBookingSuccess(true)
      setTimeout(() => {
        setShowBookingModal(false)
        setBookingSuccess(false)
        setBookingData({
          checkIn: '',
          checkOut: '',
          guests: 1,
          rooms: 1,
          guestName: '',
          guestEmail: '',
          guestPhone: '',
          specialRequests: ''
        })
      }, 3000)
    } catch (error) {
      console.error('Booking error:', error)
      alert('Booking failed. Please try again.')
    } finally {
      setBookingLoading(false)
    }
  }

  const getDaysBetween = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return 0
    const start = new Date(checkIn)
    const end = new Date(checkOut)
    const diffTime = Math.abs(end - start)
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }

  const getTotalPrice = () => {
    if (!hotel || !bookingData.checkIn || !bookingData.checkOut) return 0
    const days = getDaysBetween(bookingData.checkIn, bookingData.checkOut)
    return hotel.price * bookingData.rooms * days
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} size={20} className="star filled" />)
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" size={20} className="star half" />)
    }

    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} size={20} className="star empty" />)
    }

    return stars
  }

  const getAmenityIcon = (amenity) => {
    switch (amenity.toLowerCase()) {
      case 'wifi':
        return <Wifi size={20} />
      case 'ac':
        return <Snowflake size={20} />
      case 'pool':
        return <Coffee size={20} />
      default:
        return <Users size={20} />
    }
  }

  // DEBUG: Show state values for troubleshooting
  console.log('HotelDetail debug:', { loading, error, hotel });

  if (loading) {
    return (
      <div className="hotel-detail-loading" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div className="loading-spinner" style={{ width: 48, height: 48, border: '6px solid #eee', borderTop: '6px solid #007bff', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
        <p style={{ marginTop: 16, fontSize: 18 }}>Loading hotel details...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="hotel-detail-error" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h2 style={{ color: '#c00' }}>Oops! Something went wrong.</h2>
        <p>{error}</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 24 }}>
          <ArrowLeft size={18} />
          Back to Search
        </Link>
      </div>
    )
  }

  if (!hotel) {
    return (
      <div className="hotel-detail-placeholder" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h2>Hotel details are not available.</h2>
        <p>The hotel you are looking for could not be found.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 24 }}>
          <ArrowLeft size={18} />
          Back to Search
        </Link>
      </div>
    )
  }

  // Main hotel detail content
  return (
    <div className="hotel-detail-page" style={{ maxWidth: 700, margin: '40px auto', background: '#fff', borderRadius: 12, boxShadow: '0 2px 16px #0001', padding: 32 }}>
      <h1 style={{ fontSize: 32, marginBottom: 8 }}>{demoHotelName}</h1>
      <div style={{ color: '#555', marginBottom: 16 }}>
        <MapPin size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
        {demoLocation}
      </div>
      <hr style={{ margin: '16px 0' }} />
      <h2 style={{ fontSize: 22, marginBottom: 8 }}>Room Types & Prices</h2>
      <ul style={{ marginBottom: 16 }}>
        {demoRooms.map((room, idx) => (
          <li key={idx} style={{ marginBottom: 4 }}>
            <b>{room.name}</b> — ${room.price} per night
          </li>
        ))}
      </ul>
      <div style={{ marginBottom: 16 }}>
        <b>Check-in:</b> {demoCheckIn} &nbsp; | &nbsp;
        <b>Check-out:</b> {demoCheckOut}
      </div>
      <hr style={{ margin: '16px 0' }} />
      <h2 style={{ fontSize: 22, marginBottom: 8 }}>Amenities</h2>
      <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 12, listStyle: 'none', padding: 0 }}>
        {demoAmenities.map((amenity, idx) => (
          <li key={idx} style={{ background: '#f5f5f5', borderRadius: 6, padding: '6px 14px', fontSize: 16 }}>
            {amenity}
          </li>
        ))}
      </ul>
      <div style={{ marginTop: 32 }}>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={18} /> Back to Search
        </Link>
      </div>
    </div>
  )

  return (
    <div className="hotel-detail-page">
      <div className="container">
        <div className="detail-header">
          <Link to="/" className="back-btn">
            <ArrowLeft size={18} />
            Back to Search
          </Link>
        </div>

        <div className="hotel-detail-content">
          <div className="hotel-images">
            <div className="main-image">
              <img src={hotel.image} alt={hotel.name} />
            </div>
          </div>

          <div className="hotel-info">
            <div className="hotel-header">
              <div>
                <h1 className="hotel-name">{hotel.name}</h1>
                <div className="hotel-location">
                  <MapPin size={18} />
                  <span>{hotel.location}</span>
                </div>
              </div>
              <div className="hotel-rating">
                {renderStars(hotel.rating)}
                <span className="rating-text">{hotel.rating}</span>
              </div>
            </div>

            <div className="hotel-price-section">
              <div className="price-info">
                <span className="price-amount">${hotel.price}</span>
                <span className="price-period">per night</span>
              </div>
              <button 
                className="btn btn-primary book-btn" 
                onClick={handleBookNow}
              >
                Book Now
              </button>
            </div>

            <div className="hotel-description">
              <h3>About this property</h3>
              <p>{hotel.description}</p>
            </div>

            <div className="hotel-details">
              <div className="detail-item">
                <Clock size={18} />
                <div>
                  <h4>Check-in/Check-out</h4>
                  <p>Check-in: {hotel.checkIn} | Check-out: {hotel.checkOut}</p>
                </div>
              </div>

              <div className="detail-item">
                <MapPin size={18} />
                <div>
                  <h4>Address</h4>
                  <p>{hotel.address}</p>
                </div>
              </div>
            </div>

            <div className="hotel-amenities">
              <h3>Amenities</h3>
              <div className="amenities-grid">
                {hotel.amenities.map((amenity, index) => (
                  <div key={index} className="amenity-item">
                    {getAmenityIcon(amenity)}
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hotel-rooms">
              <h3>Available Rooms</h3>
              <div className="rooms-list">
                {hotel.rooms.map((room, index) => (
                  <div key={index} className="room-item">
                    <span>{room}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hotel-contact">
              <h3>Contact Information</h3>
              <div className="contact-info">
                <div className="contact-item">
                  <Phone size={18} />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="contact-item">
                  <Mail size={18} />
                  <span>info@{hotel.name.toLowerCase().replace(/\s+/g, '')}.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="booking-modal-overlay">
          <div className="booking-modal">
            <div className="modal-header">
              <h2>Book Your Stay</h2>
              <button 
                className="close-btn" 
                onClick={() => setShowBookingModal(false)}
              >
                ×
              </button>
            </div>

            {bookingSuccess ? (
              <div className="booking-success">
                <CheckCircle size={48} className="success-icon" />
                <h3>Booking Confirmed!</h3>
                <p>Your booking has been successfully confirmed. You will receive a confirmation email shortly.</p>
                <div className="booking-details">
                  <p><strong>Hotel:</strong> {hotel.name}</p>
                  <p><strong>Check-in:</strong> {bookingData.checkIn}</p>
                  <p><strong>Check-out:</strong> {bookingData.checkOut}</p>
                  <p><strong>Total:</strong> ${getTotalPrice()}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="booking-form">
                <div className="form-section">
                  <h3>Dates & Guests</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Check-in Date</label>
                      <input
                        type="date"
                        value={bookingData.checkIn}
                        onChange={(e) => setBookingData({...bookingData, checkIn: e.target.value})}
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Check-out Date</label>
                      <input
                        type="date"
                        value={bookingData.checkOut}
                        onChange={(e) => setBookingData({...bookingData, checkOut: e.target.value})}
                        min={bookingData.checkIn || new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Number of Guests</label>
                      <select
                        value={bookingData.guests}
                        onChange={(e) => setBookingData({...bookingData, guests: parseInt(e.target.value)})}
                        required
                      >
                        {[1,2,3,4,5,6].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Number of Rooms</label>
                      <select
                        value={bookingData.rooms}
                        onChange={(e) => setBookingData({...bookingData, rooms: parseInt(e.target.value)})}
                        required
                      >
                        {[1,2,3,4].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Room' : 'Rooms'}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h3>Guest Information</h3>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      value={bookingData.guestName}
                      onChange={(e) => setBookingData({...bookingData, guestName: e.target.value})}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        value={bookingData.guestEmail}
                        onChange={(e) => setBookingData({...bookingData, guestEmail: e.target.value})}
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone</label>
                      <input
                        type="tel"
                        value={bookingData.guestPhone}
                        onChange={(e) => setBookingData({...bookingData, guestPhone: e.target.value})}
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Special Requests (Optional)</label>
                    <textarea
                      value={bookingData.specialRequests}
                      onChange={(e) => setBookingData({...bookingData, specialRequests: e.target.value})}
                      placeholder="Any special requests or preferences..."
                      rows="3"
                    />
                  </div>
                </div>

                <div className="booking-summary">
                  <h3>Booking Summary</h3>
                  <div className="summary-item">
                    <span>Hotel:</span>
                    <span>{hotel.name}</span>
                  </div>
                  <div className="summary-item">
                    <span>Location:</span>
                    <span>{hotel.location}</span>
                  </div>
                  <div className="summary-item">
                    <span>Price per night:</span>
                    <span>${hotel.price}</span>
                  </div>
                  <div className="summary-item">
                    <span>Nights:</span>
                    <span>{getDaysBetween(bookingData.checkIn, bookingData.checkOut)}</span>
                  </div>
                  <div className="summary-item">
                    <span>Rooms:</span>
                    <span>{bookingData.rooms}</span>
                  </div>
                  <div className="summary-item total">
                    <span>Total:</span>
                    <span>${getTotalPrice()}</span>
                  </div>
                </div>

                <div className="modal-actions">
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => setShowBookingModal(false)}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={bookingLoading}
                  >
                    {bookingLoading ? 'Processing...' : 'Confirm Booking'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default HotelDetail 