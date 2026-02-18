import { useState, useEffect, useRef } from "react"
import axios from "axios"

function Chatbot() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  const chatEndRef = useRef(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const sendMessage = async () => {
    if (!message.trim()) return

    const userMessage = { role: "user", text: message }
    setMessages(prev => [...prev, userMessage])
    setLoading(true)

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/chatbot",
        { message }
      )

      const aiMessage = { role: "ai", text: res.data.reply }
      setMessages(prev => [...prev, aiMessage])
    } catch (err) {
      console.error(err)
    }

    setLoading(false)
    setMessage("")
  }

  return (
    <div style={{ position: "fixed", bottom: "20px", right: "20px" }}>
      
      {!open && (
        <button
          onClick={() => setOpen(true)}
          style={{
            padding: "12px 16px",
            borderRadius: "50px",
            background: "#4ea8ff",
            border: "none",
            cursor: "pointer"
          }}
        >
          💬 Chat
        </button>
      )}

      {open && (
        <div
          style={{
            width: "320px",
            background: "#1e1e1e",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
            color: "white"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <strong>Jampea AI</strong>
            <button
              onClick={() => setOpen(false)}
              style={{
                background: "none",
                border: "none",
                color: "white",
                cursor: "pointer"
              }}
            >
              ✖
            </button>
          </div>

          <div
            style={{
              maxHeight: "200px",
              overflowY: "auto",
              marginTop: "15px"
            }}
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  justifyContent:
                    msg.role === "user" ? "flex-end" : "flex-start",
                  marginBottom: "10px"
                }}
              >
                <div
                  style={{
                    maxWidth: "80%",
                    padding: "8px 12px",
                    borderRadius: "12px",
                    background:
                      msg.role === "user" ? "#4ea8ff" : "#2a2a2a",
                    color: "white"
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div style={{ fontSize: "12px", opacity: 0.6 }}>
                Jampea AI is typing...
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage()
            }}
            placeholder="Ask about Jampea..."
            style={{
              width: "100%",
              marginTop: "10px",
              padding: "8px",
              borderRadius: "6px",
              border: "none"
            }}
          />

          <button
            onClick={sendMessage}
            style={{
              marginTop: "10px",
              width: "100%",
              padding: "8px",
              borderRadius: "6px",
              border: "none",
              background: "#4ea8ff",
              cursor: "pointer"
            }}
          >
            Send
          </button>
        </div>
      )}
    </div>
  )
}

export default Chatbot
