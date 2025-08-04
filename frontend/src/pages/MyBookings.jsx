import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, MapPin, Users, CreditCard, CheckCircle, Clock, XCircle } from 'lucide-react'
import './MyBookings.css'

const MyBookings = () => {
  const navigate = useNavigate()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Removed login check for demo purposes
    // const user = localStorage.getItem('user')
    // if (!user) {
    //   navigate('/login')
    //   return
    // }

    // Load bookings from localStorage
    const userBookings = JSON.parse(localStorage.getItem('bookings') || '[]')
    setBookings(userBookings)
    setLoading(false)
  }, [navigate])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle size={20} className="status-icon confirmed" />
      case 'pending':
        return <Clock size={20} className="status-icon pending" />
      case 'cancelled':
        return <XCircle size={20} className="status-icon cancelled" />
      default:
        return <Clock size={20} className="status-icon pending" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return '#10b981'
      case 'pending':
        return '#f59e0b'
      case 'cancelled':
        return '#ef4444'
      default:
        return '#6b7280'
    }
  }

  if (loading) {
    return (
      <div className="my-bookings-page">
        <div className="container">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading your bookings...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="my-bookings-page">
      <div className="container">
        <div className="bookings-header">
          <h1>My Bookings</h1>
          <p>View and manage your hotel reservations</p>
        </div>

        {bookings.length === 0 ? (
          <div className="no-bookings">
            <div className="no-bookings-content">
              <Calendar size={64} className="no-bookings-icon" />
              <h2>No Bookings Yet</h2>
              <p>You haven't made any hotel bookings yet. Start exploring and book your perfect stay!</p>
              <button 
                className="btn btn-primary"
                onClick={() => navigate('/')}
              >
                Browse Hotels
              </button>
            </div>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map((booking) => (
              <div key={booking.id} className="booking-card">
                <div className="booking-header">
                  <div className="booking-title">
                    <h3>{booking.hotelName}</h3>
                    <div className="booking-location">
                      <MapPin size={16} />
                      <span>{booking.hotelLocation}</span>
                    </div>
                  </div>
                  <div className="booking-status">
                    {getStatusIcon(booking.status)}
                    <span 
                      className="status-text"
                      style={{ color: getStatusColor(booking.status) }}
                    >
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                  </div>
                </div>

                <div className="booking-details">
                  <div className="detail-row">
                    <div className="detail-item">
                      <Calendar size={16} />
                      <div>
                        <span className="detail-label">Check-in:</span>
                        <span className="detail-value">{booking.checkIn}</span>
                      </div>
                    </div>
                    <div className="detail-item">
                      <Calendar size={16} />
                      <div>
                        <span className="detail-label">Check-out:</span>
                        <span className="detail-value">{booking.checkOut}</span>
                      </div>
                    </div>
                  </div>

                  <div className="detail-row">
                    <div className="detail-item">
                      <Users size={16} />
                      <div>
                        <span className="detail-label">Guests:</span>
                        <span className="detail-value">{booking.guests} {booking.guests === 1 ? 'Guest' : 'Guests'}</span>
                      </div>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Rooms:</span>
                      <span className="detail-value">{booking.rooms} {booking.rooms === 1 ? 'Room' : 'Rooms'}</span>
                    </div>
                  </div>

                  <div className="detail-row">
                    <div className="detail-item">
                      <span className="detail-label">Guest Name:</span>
                      <span className="detail-value">{booking.guestName}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Email:</span>
                      <span className="detail-value">{booking.guestEmail}</span>
                    </div>
                  </div>

                  {booking.specialRequests && (
                    <div className="detail-row">
                      <div className="detail-item full-width">
                        <span className="detail-label">Special Requests:</span>
                        <span className="detail-value">{booking.specialRequests}</span>
                      </div>
                    </div>
                  )}

                  <div className="booking-summary">
                    <div className="summary-row">
                      <span>Booking Date:</span>
                      <span>{formatDate(booking.bookingDate)}</span>
                    </div>
                    <div className="summary-row total">
                      <span>Total Amount:</span>
                      <span className="total-amount">${booking.totalPrice}</span>
                    </div>
                  </div>
                </div>

                <div className="booking-actions">
                  <button className="btn btn-secondary">
                    View Details
                  </button>
                  {booking.status === 'confirmed' && (
                    <button className="btn btn-primary">
                      Modify Booking
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyBookings 