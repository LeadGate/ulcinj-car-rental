import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";
import Index from "./pages/Index";

const AirportTransfers = lazy(() => import("./pages/AirportTransfers"));
const BeachesDayTrips = lazy(() => import("./pages/BeachesDayTrips"));
const DrivingParkingGuide = lazy(() => import("./pages/DrivingParkingGuide"));
const CrossBorderMontenegro = lazy(() => import("./pages/CrossBorderMontenegro"));
const CarRentalPrices = lazy(() => import("./pages/CarRentalPrices"));
const FAQ = lazy(() => import("./pages/FAQ"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const NotFound = lazy(() => import("./pages/NotFound"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const App = () => (
  <BrowserRouter>
    <ScrollToTop />
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><div className="text-muted-foreground">Loading...</div></div>}>
      <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/airport-transfers" element={<AirportTransfers />} />
            <Route path="/beaches-day-trips" element={<BeachesDayTrips />} />
            <Route path="/driving-parking-guide" element={<DrivingParkingGuide />} />
            <Route path="/cross-border-car-rental-montenegro" element={<CrossBorderMontenegro />} />
            <Route path="/ulcinj-car-rental-prices" element={<CarRentalPrices />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default App;
