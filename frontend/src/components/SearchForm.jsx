import { useState, useEffect } from 'react'
import DatePicker from 'react-datepicker'
import { Search, MapPin, Calendar, Users } from 'lucide-react'
import { hotelAPI } from '../services/api'
import 'react-datepicker/dist/react-datepicker.css'
import './SearchForm.css'

const SearchForm = ({ onSearch, loading }) => {
  const [location, setLocation] = useState('')
  const [checkInDate, setCheckInDate] = useState(null)
  const [checkOutDate, setCheckOutDate] = useState(null)
  const [guests, setGuests] = useState(2)
  const [locations, setLocations] = useState([])
  const [showLocations, setShowLocations] = useState(false)

  useEffect(() => {
    fetchLocations()
  }, [])

  const fetchLocations = async () => {
    try {
      const response = await hotelAPI.getLocations()
      setLocations(response.data || [])
    } catch (error) {
      console.error('Error fetching locations:', error)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (!location.trim()) return

    const searchData = {
      location: location.trim(),
      checkInDate,
      checkOutDate,
      guests
    }
    onSearch(searchData)
  }

  const handleLocationSelect = (selectedLocation) => {
    setLocation(selectedLocation)
    setShowLocations(false)
  }

  const isCheckOutValid = checkInDate && checkOutDate && checkOutDate > checkInDate

  return (
    <div className="search-form-container">
      <form onSubmit={handleSearch} className="search-form">
        <div className="search-inputs">
          {/* Location Input */}
          <div className="form-group location-group">
            <label className="form-label">
              <MapPin size={16} />
              Location
            </label>
            <div className="location-input-container">
              <input
                type="text"
                className="form-input"
                placeholder="Where are you going?"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onFocus={() => setShowLocations(true)}
                required
              />
              {showLocations && (
                <div className="location-dropdown">
                  {/* Quick Location Options */}
                  <div className="quick-locations">
                    <button
                      type="button"
                      className="location-option quick-option"
                      onClick={() => handleLocationSelect('Kathmandu')}
                    >
                      Kathmandu
                    </button>
                    <button
                      type="button"
                      className="location-option quick-option"
                      onClick={() => handleLocationSelect('Pokhara')}
                    >
                      Pokhara
                    </button>
                    <button
                      type="button"
                      className="location-option quick-option"
                      onClick={() => handleLocationSelect('Nepalgunj')}
                    >
                      Nepalgunj
                    </button>
                  </div>
                  {/* All Available Locations */}
                  {locations.length > 0 && (
                    <div className="all-locations">
                      <div className="location-section-title">All Locations:</div>
                      {locations
                        .filter(loc => loc.toLowerCase().includes(location.toLowerCase()))
                        .map((loc, index) => (
                          <button
                            key={index}
                            type="button"
                            className="location-option"
                            onClick={() => handleLocationSelect(loc)}
                          >
                            {loc}
                          </button>
                        ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Check-in Date */}
          <div className="form-group">
            <label className="form-label">
              <Calendar size={16} />
              Check-in
            </label>
            <DatePicker
              selected={checkInDate}
              onChange={(date) => setCheckInDate(date)}
              selectsStart
              startDate={checkInDate}
              endDate={checkOutDate}
              minDate={new Date()}
              placeholderText="Select check-in date"
              className="form-input"
              dateFormat="MMM dd, yyyy"
            />
          </div>

          {/* Check-out Date */}
          <div className="form-group">
            <label className="form-label">
              <Calendar size={16} />
              Check-out
            </label>
            <DatePicker
              selected={checkOutDate}
              onChange={(date) => setCheckOutDate(date)}
              selectsEnd
              startDate={checkInDate}
              endDate={checkOutDate}
              minDate={checkInDate || new Date()}
              placeholderText="Select check-out date"
              className="form-input"
              dateFormat="MMM dd, yyyy"
            />
          </div>

          {/* Guests */}
          <div className="form-group">
            <label className="form-label">
              <Users size={16} />
              Guests
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value))}
              className="form-input"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                <option key={num} value={num}>
                  {num} {num === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary search-btn"
          // disabled={loading || !location.trim() || !isCheckOutValid}
        >
          {loading ? (
            <>
              <div className="loading-spinner"></div>
              Searching...
            </>
          ) : (
            <>
              <Search size={18} />
              Search Hotels
            </>
          )}
        </button>
      </form>
    </div>
  )
}

export default SearchForm 