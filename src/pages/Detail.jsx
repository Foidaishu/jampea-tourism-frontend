import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import axios from "axios"
import { Link } from "react-router-dom"

function Detail() {
  const { id } = useParams()
  const [destination, setDestination] = useState(null)

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/destinations/${id}`)
      .then(res => setDestination(res.data.data))
      .catch(err => console.error(err))
  }, [id])

  if (!destination) return <p style={{ color: "white", padding: "40px" }}>Loading...</p>

  return (
    <div style={{ padding: "40px", background: "#121212", minHeight: "100vh", color: "white" }}>
      <Link to="/" style={{ color: "#4ea8ff" }}>← Back</Link>

      <h1 style={{ marginTop: "20px" }}>{destination.name}</h1>
      <p>{destination.description}</p>
      <p><strong>Category:</strong> {destination.category}</p>
      <p><strong>Location:</strong> {destination.location}</p>
      <p><strong>Ticket:</strong> {destination.ticket_price}</p>
      <p><strong>Open Time:</strong> {destination.open_time}</p>
    </div>
  )
}

export default Detail
