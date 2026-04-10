import React, { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:3001", {
  transports: ["websocket"], // 👈 force websocket
});

function App() {
  const [username, setUsername] = useState(""); 
  const [showChat, setShowChat] = useState(false);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [room, setRoom] = useState("");

  // receive messages (IMPORTANT FIX)
  useEffect(() => {
    socket.on("receive_message", (data) => {
      setChat((prev) => [...prev, data]);
    });

    return () => socket.off("receive_message");
  }, []);

 const sendMessage = () => {
  if (message !== "") {
    const messageData = {
      room: room,
      user: username,
      message: message, 
    };

    socket.emit("send_message", messageData);
    setChat((prev) => [...prev, messageData]); // show own msg
    setMessage("");
  }
};

  // Join screen
  if (!showChat) {
    return (
      <div>
        <input
  placeholder="Enter Username"
  onChange={(e) => setUsername(e.target.value)}
/>

<input
  placeholder="Enter Room ID"
  onChange={(e) => setRoom(e.target.value)}
/>

<button
  onClick={() => {
    socket.emit("join_room", room);
    setShowChat(true);
  }}
>
  Join Chat
</button>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Chat App</h2>

      <div style={{ minHeight: "200px" }}>
        {chat.map((msg, index) => (
          <p key={index}>
            <strong>{msg.user}:</strong> {msg.message}
          </p>
        ))}
      </div>

      <input
        value={message}
        placeholder="Type message..."
        onChange={(e) => setMessage(e.target.value)}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;