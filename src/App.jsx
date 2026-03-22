import React from "react";
import HomePage from "./Pages/HomePage";
import GeneratePage from "./Pages/GeneratePage";
import { BrowserRouter,Routes,Route } from "react-router-dom";

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage/>}></Route>
      <Route path="/generate" element={<GeneratePage/>}></Route>
    </Routes>
    </BrowserRouter>
  )
};

export default App;
