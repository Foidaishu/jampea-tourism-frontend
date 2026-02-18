import { useState, useEffect } from "react"

const slides = [
  {
    image: "/images/jampea1.jpg",
    title: "Explore The Untouched Side of Indonesia",
    description: "Hidden reefs, quiet beaches, real island life."
  },
  {
    image: "/images/jampea2.jpg",
    title: "Dive Into Untouched Coral Reefs",
    description: "Snorkel vibrant marine ecosystems."
  },
  {
    image: "/images/jampea3.jpg",
    title: "Live The Island Way",
    description: "Experience authentic coastal culture."
  }
]

function HeroSlider() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{ position: "relative", height: "100vh", width: "100%", overflow: "hidden", marginTop: 0 }}>
      
      {slides.map((slide, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backgroundImage: `url(${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transition: "opacity 1.5s ease, transform 5s ease",
            opacity: index === current ? 1 : 0,
            transform: index === current ? "scale(1.1)" : "scale(1)"
          }}
        />
      ))}

      {/* Dark Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.65), rgba(0,0,0,0.4))"
        }}
      />

      {/* Text Content */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "10%",
          transform: "translateY(-50%)",
          color: "white",
          maxWidth: "600px"
        }}
      >
        <h1 style={{ fontSize: "56px", marginBottom: "20px", lineHeight: "1.2" }}>
          {slides[current].title}
        </h1>

        <p style={{ fontSize: "20px", marginBottom: "30px", opacity: 0.9 }}>
          {slides[current].description}
        </p>

        <button
          onClick={() => {
            document
              .getElementById("explore-section")
              ?.scrollIntoView({ behavior: "smooth" })
          }}
          style={{
            padding: "14px 28px",
            borderRadius: "8px",
            border: "none",
            background: "#4ea8ff",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "600"
          }}
        >
          Start Exploring →
        </button>
      </div>

      {/* Indicators */}
      <div
        style={{
          position: "absolute",
          bottom: "30px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "12px"
        }}
      >
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: index === current ? "#4ea8ff" : "white",
              opacity: index === current ? 1 : 0.6,
              cursor: "pointer",
              transition: "all 0.3s ease"
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default HeroSlider
