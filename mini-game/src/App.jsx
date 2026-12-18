import { useState } from "react";
import Register from "./Register";
import Login from "./Login";
import DogGame from "./DogGame";

function App() {
  // Start on the register page (or change to "login" if preferred)
  const [currentPage, setCurrentPage] = useState("register");

  return (
    <div>
      {currentPage === "register" && (
        <Register onSwitchToLogin={() => setCurrentPage("login")} />
      )}

      {currentPage === "login" && (
        <Login
          onLoginSuccess={() => setCurrentPage("game")}
          onSwitchToRegister={() => setCurrentPage("register")}
        />
      )}

      {currentPage === "game" && (
        <div>
          <div style={{ textAlign: "right", maxWidth: "520px", margin: "1rem auto 0" }}>
            <button
              onClick={() => setCurrentPage("login")}
              style={{
                padding: "6px 12px",
                borderRadius: "6px",
                border: "1px solid #cbd5e1",
                background: "#fff",
                cursor: "pointer",
              }}
            >
              Log Out
            </button>
          </div>
          <DogGame />
        </div>
      )}
    </div>
  );
}

export default App;
