import { Routes, Route } from "react-router-dom";
import { HomePage } from "./HomePage";
import { ServiceDetailsPage } from "./ServiceDetailsPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/applications" element={<ServiceDetailsPage />} />
    </Routes>
  );
}
