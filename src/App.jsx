import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import MainLayout from "./layouts/MainLayout";
import Story from "./pages/Story";
import Characters from "./pages/Characters";

function App() {
  const location = useLocation();

  return (
    <>
      <Routes location={location} key={location.pathname}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/story" element={<Story />} />
          <Route path="/characters" element={<Characters />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
