import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./Homepage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<div>Home</div>} />
        <Route path="/homepage" element={<Homepage />} />
      </Routes>
    </BrowserRouter>
    // <div>Hello there!</div>
  );
}

export default App;
