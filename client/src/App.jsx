import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./components/TerrorSystem";
import TerrorQuiz from "./components/TerrorQuiz";

function App() {
  return (
    <>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/terror/quiz" element={<TerrorQuiz />} />
      </Routes>
    </>
  );
}

export default App;
