import "./App.css";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ReactGA from "react-ga4";
import usePageTracking from "./hooks/usePageTracking";

// each page is its own chunk, so a route only downloads what it renders
const Home = lazy(() => import("./pages/Home"));
const Fourier = lazy(() => import("./pages/legacy/Fourier"));
const LL1 = lazy(() => import("./pages/legacy/LL1"));
const LR1 = lazy(() => import("./pages/legacy/LR1"));
const Map = lazy(() => import("./pages/legacy/Map"));
const NeuralNet = lazy(() => import("./pages/legacy/NeuralNet"));
const PlantSystem = lazy(() => import("./pages/legacy/PlantSystem"));
const Particles = lazy(() => import("./pages/Particles"));

ReactGA.initialize(import.meta.env.VITE_GA_TRACKING_ID, {
  gaOptions: {
    debug_mode: import.meta.env.DEV,
  },
});

function AppRoutes() {
  usePageTracking();
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fourier" element={<Fourier />} />
        <Route path="/ll1" element={<LL1 />} />
        <Route path="/lr1" element={<LR1 />} />
        <Route path="/map" element={<Map />} />
        <Route path="/neural-net" element={<NeuralNet />} />
        <Route path="/plant-system" element={<PlantSystem />} />
        <Route path="/particles" element={<Particles />} />
      </Routes>
    </Suspense>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
