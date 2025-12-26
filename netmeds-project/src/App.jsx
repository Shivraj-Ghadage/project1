import React from "react";
import { Routes, Route } from "react-router-dom";

// Pages
import Home from "./src/pages/Home";

function App() {
  return (
    <Routes>
      {/* Home page route */}
      <Route path="/" element={<Home />} />
    </Routes>
  );
}

export default App;
