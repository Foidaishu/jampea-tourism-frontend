function WhyJampea() {
  return (
    <section
      style={{
        padding: "120px 10%",
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        gap: "80px",
        alignItems: "stretch", // 🔥 penting
        flexWrap: "wrap"
      }}
    >
      {/* IMAGE SIDE */}
      <div
        style={{
          flex: 1,
          minWidth: "350px",
          display: "flex"
        }}
      >
        <img
          src="/images/jampea-coast.jpg"
          alt="Jampea Coast"
          style={{
            width: "100%",
            height: "100%",        // 🔥 bikin full height
            objectFit: "cover",
            borderRadius: "24px",
            boxShadow: "0 30px 60px rgba(0,0,0,0.4)"
          }}
        />
      </div>

      {/* TEXT SIDE */}
      <div
        style={{
          flex: 1,
          minWidth: "350px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center"
        }}
      >
        <h2 style={{ fontSize: "42px", marginBottom: "30px" }}>
          Why Adventurers Love Jampea
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
          <div>
             <strong>Untouched Coral Reefs</strong>
            <p style={{ opacity: 0.8, marginTop: "8px" }}>
              Snorkeling dan diving di perairan jernih tanpa keramaian wisata massal.
            </p>
          </div>

          <div>
             <strong>Raw Island Landscape</strong>
            <p style={{ opacity: 0.8, marginTop: "8px" }}>
              Pantai sunyi, teluk tersembunyi, dan garis pantai alami.
            </p>
          </div>

          <div>
             <strong>Authentic Coastal Life</strong>
            <p style={{ opacity: 0.8, marginTop: "8px" }}>
              Kehidupan nelayan lokal yang masih tradisional dan autentik.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyJampea
    