import { useEffect, useState } from "react"
import axios from "axios"
import { Link } from "react-router-dom"
import Chatbot from "../components/Chatbot"
import HeroSlider from "../components/HeroSlider"
import Navbar from "../components/Navbar"
import WhyJampea from "../components/WhyJampea"
import FeaturedSlider from "../components/FeaturedSlider"
import { useNavigate } from "react-router-dom";


function Home() {
  const [destinations, setDestinations] = useState([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate();
  useEffect(() => {
    const delay = setTimeout(() => {
      setLoading(true)

      axios
        .get(`http://127.0.0.1:8000/api/destinations?search=${search}`)
        .then(res => {
          setDestinations(res.data.data)
        })
        .catch(err => {
          console.error(err)
        })
        .finally(() => {
          setLoading(false)
        })
    }, 400)

    return () => clearTimeout(delay)
  }, [search])

  return (
    <div style={{ background: "var(--dark-bg)", color: "white" }}>
      
      {/* NAVBAR (with search) */}
      <Navbar search={search} setSearch={setSearch} />

      {/* HERO SECTION */}
      <HeroSlider />
      <WhyJampea />
      <FeaturedSlider />
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <button
          onClick={() => navigate("/destinations")}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            borderRadius: "8px",
            backgroundColor: "#4ea8de",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          View All Destinations
        </button>
      </div>
      {/* DESTINATION SECTION */}
      <section
        id="explore-section"
        style={{
          padding: "120px 10% 80px 10%",
          maxWidth: "1200px",
          margin: "0 auto"
        }}
      >
        <h1 style={{ marginBottom: "40px", fontSize: "36px" }}>
          Explore Jampea
        </h1>

        {/* Loading */}
        {loading && (
          <p style={{ opacity: 0.6 }}>Loading destinations...</p>
        )}

        {/* Empty state */}
        {!loading && destinations.length === 0 && (
          <p style={{ opacity: 0.6 }}>No destinations found.</p>
        )}

        {/* Destination Cards */}
        {!loading &&
          destinations.map(dest => (
            <div
              key={dest.id}
              style={{
                background: "var(--card-bg)",
                padding: "28px",
                borderRadius: "14px",
                marginBottom: "28px",
                transition: "all 0.3s ease"
              }}
            >
              <h2 style={{ marginBottom: "12px" }}>{dest.name}</h2>

              <p style={{ marginBottom: "12px", opacity: 0.85 }}>
                {dest.description}
              </p>

              <small style={{ opacity: 0.6 }}>
                Category: {dest.category}
              </small>

              <br /><br />

              <Link
                to={`/destination/${dest.id}`}
                style={{
                  color: "var(--primary)",
                  fontWeight: "600"
                }}
              >
                View Detail →
              </Link>
            </div>
          ))}  
      </section>

      <Chatbot />
    </div>
  )
}

export default Home
