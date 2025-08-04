import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./shared/layouts/MainLayout";
import Flights from "./modules/Flights/pages/Flights";
import Explore from "@/modules/Explore/pages/Explore";
import Hotels from "@/modules/Hotels/pages/Hotels";
import Travel from "@/modules/Travel/pages/Travel";
import Rent from "@/modules/Rent/pages/Rent";

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/flights" replace />} />
          <Route path="/flights" element={<Flights />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/hotel" element={<Hotels />} />
          <Route path="/travel" element={<Travel />} />
          <Route path="/rent" element={<Rent />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
