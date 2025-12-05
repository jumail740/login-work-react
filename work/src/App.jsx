import React from "react";
import Home from "./components/home";
import Login from "./components/login";
import { BrowserRouter,Route,Routes } from "react-router-dom"
function App(){
return(
  <>
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Home></Home>}/>
    <Route path="/login" element={<Login></Login>}/>
    <Route path="/home" element={<Home></Home>}/>


  </Routes>
  </BrowserRouter>
  <div>
       
  </div>
  </>
)
}
export default App