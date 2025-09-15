import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "../../components/sidebar";
import Login from "../auth/login";
import Favorites from '../favorites';
import Feed from '../feed';
import Library from '../library';
import Player from '../player';
import Trending from '../trending';
import './home.css';



export default function Home() {

  const [token, setToken] = useState("");

  useEffect(() => {
    const savedToken = localStorage.getItem("access_token");
    if (savedToken) {
      setToken(savedToken);
    }

  const code = new URLSearchParams(window.location.search).get("code");
    if (code) {
      
      const fetchedToken = "FAKE_TOKEN_FROM_API"; 
      setToken(fetchedToken);
      localStorage.setItem("access_token", fetchedToken);
    }
  }, []);

  return (
    <Router>
      <div className="main-body">
         {!token ? (
          <Login setToken={setToken} />
        ) : (
          <><Sidebar />
            <Routes>
              <Route path="/" element={<Navigate to="/feed" replace />} />
              <Route path="/library" element={<Library />} />
              <Route path="/feed" element={<Feed />} />
              <Route path="/trending" element={<Trending />} />
              <Route path="/player" element={<Player />} />
              <Route path="/favorites" element={<Favorites />} />
            </Routes>
          </>
        )}
      </div>
    </Router>
  );
}