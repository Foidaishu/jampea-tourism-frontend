import { useState } from "react"
import { Link } from "react-router-dom"

const featured = [
  {
    id: 1,
    name: "Pantai Bonesialla",
    description: "Pantai berpasir putih dengan terumbu karang alami.",
    image: "/images/bonesialla1.png"
  },
  {
    id: 2,
    name: "Pelabuhan Jampea",
    description: "Gerbang utama menuju kehidupan pulau Jampea.",
    image: "/images/pelabuhan1.jpg"
  },
  {
    id: 3,
    name: "Teluk Kampe",
    description: "Teluk tersembunyi dengan panorama dramatis.",
    image: "/images/telukkampe1.jpg"
  }
]

function FeaturedSlider() {
  const [index, setIndex] = useState(0)
  const maxIndex = featured.length - 1

  const next = () => {
    setIndex((prev) => (prev === maxIndex ? 0 : prev + 1))
  }

  const prev = () => {
    setIndex((prev) => (prev === 0 ? maxIndex : prev - 1))
  }

  return (
    <section
      style={{
        padding: "120px 0",
        position: "relative",
        overflow: "hidden",
        transition: "background-image 0.8s ease"
      }}
    >
      {/* 🔥 BLUR BACKGROUND */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${featured[index].image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(60px)",
          transform: "scale(1.2)",
          opacity: 0.4,
          transition: "all 0.8s ease",
          zIndex: 0
        }}
      />

      {/* Dark Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.6)",
          zIndex: 1
        }}
      />

      <h2
        style={{
          textAlign: "center",
          fontSize: "36px",
          marginBottom: "60px",
          position: "relative",
          zIndex: 2
        }}
      >
        Featured Destinations
      </h2>

      {/* SLIDER */}
      <div
        style={{
          display: "flex",
          transition: "transform 0.7s cubic-bezier(.77,0,.18,1)",
          transform: `translateX(-${index * 100}%)`,
          position: "relative",
          zIndex: 2
        }}
      >
        {featured.map((item) => (
          <div
            key={item.id}
            style={{
              minWidth: "100%",
              padding: "0 15%",
              boxSizing: "border-box"
            }}
          >
            <div
              style={{
                height: "400px",
                borderRadius: "24px",
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 30px 80px rgba(0,0,0,0.6)"
              }}
            >
              <div
                style={{
                  position: "absolute",
                  bottom: "40px",
                  left: "40px",
                  color: "white"
                }}
              >
                <h3 style={{ fontSize: "28px", marginBottom: "10px" }}>
                  {item.name}
                </h3>

                <p style={{ marginBottom: "15px", opacity: 0.85 }}>
                  {item.description}
                </p>

                <Link
                  to={`/destination/${item.id}`}
                  style={{ color: "#4ea8ff", fontWeight: "600" }}
                >
                  View Detail →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* NAV BUTTONS */}
      <button
        onClick={prev}
        style={{
          position: "absolute",
          left: "60px",
          top: "50%",
          transform: "translateY(-50%)",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(10px)",
          borderRadius: "50%",
          width: "50px",
          height: "50px",
          color: "#ccc",
          fontSize: "22px",
          cursor: "pointer",
          zIndex: 2
        }}
      >
        ‹
      </button>

      <button
        onClick={next}
        style={{
          position: "absolute",
          right: "60px",
          top: "50%",
          transform: "translateY(-50%)",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(10px)",
          borderRadius: "50%",
          width: "50px",
          height: "50px",
          color: "#ccc",
          fontSize: "22px",
          cursor: "pointer",
          zIndex: 2
        }}
      >
        ›
      </button>
    </section>
  )
}

export default FeaturedSlider