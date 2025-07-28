import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MainContent from "./components/MainContent";
import StepsTimeline from "./components/StepsTimeline";
import CreatePage from "./pages/CreatePage";
import LoginPage from "./pages/LoginPage";

import './assets/style.css';
import './assets/timeline.css';
import './assets/CreatePage.css';
import './assets/LoginPage.css';
function App() {
  return (
    <Router>
    <Header />
    <Routes>
      <Route path="/" element={<MainContent />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/create" element={<CreatePage />} />
    </Routes>
  </Router>
  );
}

export default App;


