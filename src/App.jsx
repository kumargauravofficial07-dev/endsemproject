import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import MonthView from "./pages/MonthView";
import WeekView from "./pages/WeekView";
import DayView from "./pages/DayView";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<MonthView />} />
        <Route path="/week" element={<WeekView />} />
        <Route path="/day" element={<DayView />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;