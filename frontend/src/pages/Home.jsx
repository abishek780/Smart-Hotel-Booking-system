import { useState, useEffect } from 'react'
import SearchForm from '../components/SearchForm'
import HotelCard from '../components/HotelCard'
import { hotelAPI } from '../services/api'
import { Search, MapPin, Star } from 'lucide-react'
import './Home.css'

const Home = () => {
  const [hotels, setHotels] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchPerformed, setSearchPerformed] = useState(false)
  const [searchParams, setSearchParams] = useState(null)

  useEffect(() => {
    // Load initial hotels
    fetchHotels()
  }, [])

  const fetchHotels = async (location = '') => {
    setLoading(true)
    try {
      const response = await hotelAPI.getHotels(location)
      setHotels(response.data.data || [])
    } catch (error) {
      console.error('Error fetching hotels:', error)
      setHotels([])
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (searchData) => {
    setSearchParams(searchData)
    setSearchPerformed(true)
    fetchHotels(searchData.location)
  }

  const handleClearSearch = () => {
    setSearchParams(null)
    setSearchPerformed(false)
    fetchHotels()
  }

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Step into the Heart of Himalayas
            </h1>
            <p className="hero-subtitle">
              Explore all 77 districts of Nepal - from the majestic Himalayas to the lush Terai plains. 
              Book hotels across the country and experience authentic Nepali hospitality.
            </p>
          </div>
        </div>
      </div>

      <div className="container">
        <SearchForm onSearch={handleSearch} loading={loading} />

        {searchPerformed && (
          <div className="search-results-header">
            <div className="search-info">
              <h2>Search Results</h2>
              <p>
                Found {hotels.length} hotels in {searchParams?.location}
              </p>
            </div>
            <button onClick={handleClearSearch} className="btn btn-outline">
              Clear Search
            </button>
          </div>
        )}

        {!searchPerformed && (
          <div className="featured-section">
            <h2>Featured Destinations in Nepal</h2>
            <div className="featured-grid">
              {['Kathmandu', 'Pokhara', 'Nepalgunj'].map((city) => (
                <button
                  key={city}
                  onClick={() => handleSearch({ location: city })}
                  className="featured-card"
                >
                  <MapPin size={24} />
                  <span>{city}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Searching for the best hotels...</p>
          </div>
        ) : (
          <div className="hotels-grid">
            {hotels.length > 0 ? (
              hotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))
            ) : searchPerformed ? (
              <div className="no-results-container">
                <div className="no-results">
                  <Search size={48} />
                  <h3>No hotels found in {searchParams?.location}</h3>
                  <p>Try searching for a different location or check out these popular hotels:</p>
                </div>
                <div className="suggested-hotels">
                  <h4>Popular Hotels You Might Like:</h4>
                  <div className="suggested-hotels-list">
                    {[
                      'Kathmandu Grand Hotel',
                      'Pokhara Lakeside Resort', 
                      'Chitwan Jungle Lodge',
                      'Mustang Mountain Resort',
                      'Bhaktapur Heritage Inn',
                      'Gorkha Palace Hotel'
                    ].map((hotelName, index) => (
                      <span 
                        key={index} 
                        className="suggested-hotel-name"
                        onClick={() => handleSearch({ location: hotelName.split(' ')[0] })}
                      >
                        {hotelName}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="no-results">
                <Search size={48} />
                <h3>No hotels found</h3>
                <p>Search for hotels to get started.</p>
              </div>
            )}
          </div>
        )}

        {!searchPerformed && hotels.length > 0 && (
          <div className="stats-section">
            <div className="stats-grid">
              <div className="stat-item">
                <Star className="stat-icon" />
                <div>
                  <h3>4.5+</h3>
                  <p>Average Rating</p>
                </div>
              </div>
              <div className="stat-item">
                <MapPin className="stat-icon" />
                <div>
                  <h3>77</h3>
                  <p>Districts of Nepal</p>
                </div>
              </div>
              <div className="stat-item">
                <Search className="stat-icon" />
                <div>
                  <h3>24/7</h3>
                  <p>Support</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home 