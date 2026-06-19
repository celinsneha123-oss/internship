import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Login from "./assets/pages/Login";
import Signup from "./assets/pages/Signup";
import Home from "./assets/pages/Home";

import "./styles/App.css";

function App() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [isSignedUp, setIsSignedUp] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Login
              user={user}
              isSignedUp={isSignedUp}
            />
          }
        />

        <Route
          path="/signup"
          element={
            <Signup
              setUser={setUser}
              setIsSignedUp={setIsSignedUp}
            />
          }
        />

        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;