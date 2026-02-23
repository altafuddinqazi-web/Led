import React, { useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, onValue } from "firebase/database";

// 🔹 YOUR FIREBASE CONFIG (replace with your own)
const firebaseConfig = {
  apiKey: "AIzaSyBEQ7RFrVkojqFPlq0buXoXE81VcalU3Dc",
  authDomain: "blink-led-e8204.firebaseapp.com",
  databaseURL: "https://blink-led-e8204-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "blink-led-e8204",
  storageBucket: "blink-led-e8204.firebasestorage.app",
  messagingSenderId: "273902254182",
  appId: "1:273902254182:web:4ae2522b5bd4af0ff155a7"
};

// 🔹 Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const ledRef = ref(database, "LED_STATUS");

function App() {
  const [ledStatus, setLedStatus] = useState(false);

  // 🔹 Listen to Firebase changes
  useEffect(() => {
    onValue(ledRef, (snapshot) => {
      const data = snapshot.val();
      if (data !== null) {
        setLedStatus(data);
      }
    });
  }, []);

  // 🔹 Turn LED ON
  const turnOn = () => {
    set(ledRef, true);
  };

  // 🔹 Turn LED OFF
  const turnOff = () => {
    set(ledRef, false);
  };

  return (
    <div style={styles.container}>
      <h1>Firebase LED Control</h1>

      <h2>
        LED Status:{" "}
        <span style={{ color: ledStatus ? "green" : "red" }}>
          {ledStatus ? "ON" : "OFF"}
        </span>
      </h2>

      <button style={styles.onButton} onClick={turnOn}>
        Turn ON
      </button>

      <button style={styles.offButton} onClick={turnOff}>
        Turn OFF
      </button>
    </div>
  );
}

// 🔹 Simple Normal Theme Styles
const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
    fontFamily: "Arial"
  },
  onButton: {
    padding: "10px 20px",
    margin: "10px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    cursor: "pointer"
  },
  offButton: {
    padding: "10px 20px",
    margin: "10px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};

export default App;