import React, { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:3001");

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = () => {
    socket.emit("send_message", message);
    setMessage("");
  };

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setChat((prev) => [...prev, data]);
    });

    // Optional cleanup to avoid duplicate listeners if component unmounts
    return () => {
      socket.off("receive_message");
    };
  }, []); // empty dependency array → runs only once

  return (
    <div>
      <h2>Chat App</h2>
      {chat.map((msg, index) => (
        <p key={index}>{msg}</p>
      ))}
      <input value={message} onChange={(e) => setMessage(e.target.value)} />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;