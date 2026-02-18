import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar"

function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/destinations?search=${search}`)
      .then((res) => {
        setDestinations(res.data.data);
      })
      .catch((err) => console.error(err));
  }, [search]);

  return (
    <div style={{ padding: "40px", background: "#0b1c2d", minHeight: "100vh", color: "white" }}>
      <Navbar search={search} setSearch={setSearch} />
      <h1><br />All Destinations</h1>

      <br />

      {destinations.map((destination) => (
        <div
          key={destination.id}
          style={{
            background: "#1e2f45",
            padding: "20px",
            marginBottom: "20px",
            borderRadius: "12px",
          }}
        >
          <h2>{destination.name}</h2>
          <p>{destination.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Destinations;
