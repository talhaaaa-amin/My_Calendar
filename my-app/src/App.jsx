import React from "react";
import { Routes, Route } from "react-router-dom";
import MyCalendarComponent from "./Components/MyCalendarComponent";
import Navbar from "./Components/Navbar";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navbar />} />
      </Routes>
      <div>
        {" "}
        <MyCalendarComponent />
      </div>
    </>
  );
};

export default App;
