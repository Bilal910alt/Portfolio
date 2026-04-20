import AAA from "./page/AAA";
import HHH from "./page/HHH";
import PPP from "./page/PPP";
import SSS from "./page/SSS";
import UltraSpace from "./UltraSpace";
import { BrowserRouter, Route, Routes } from "react-router-dom";
export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HHH/>}>
            <Route path="/" element={<AAA/>} />
            <Route path="/projects" element={<PPP/>} />
            <Route path="/skill" element={<SSS/>} />
          </Route>
        </Routes>
      </BrowserRouter>
      <UltraSpace/>
      

    </>
  );
}