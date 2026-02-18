function DestinationCard({ destination }) {
  return (
    <div style={{
      display: "flex",
      gap: "20px",
      padding: "20px",
      backgroundColor: "#1e2a3a",
      borderRadius: "12px",
      marginBottom: "20px",
      alignItems: "center"
    }}>
      
      <img 
        src={`/images/jampea1.jpg`} 
        alt={destination.name}
        style={{
          width: "200px",
          height: "150px",
          objectFit: "cover",
          borderRadius: "8px"
        }}
      />

      <div>
        <h2 style={{ margin: 0 }}>{destination.name}</h2>
        <p style={{ opacity: 0.7 }}>{destination.description}</p>
      </div>
    </div>
  );
}

export default DestinationCard;
