import { Routes,Route } from "react-router-dom";
import Home from "./components/Home";
import MatchDetails from "./components/MatchDetails";
import PointsTable from "./components/PointsTable"
import Navbar from "./components/Navbar"

function App(){

  return (
    <Routes>
      <Route path='/' element={<Navbar/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/matchDetail/:id" element={<MatchDetails/>}/>
        <Route path="/news" element={<h1 className="bg-black text-white h-screen flex justify-center items-center">Coming Soon....</h1>}/>
        <Route path="/pointstable" element={<PointsTable/>}/>
      </Route>
    </Routes>  
  );
}

export default App