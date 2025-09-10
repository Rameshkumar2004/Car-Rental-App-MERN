import { useState } from "react";
import Navebar from "./Components/Navebar";
import { Route, Routes, useLocation } from "react-router-dom";
import CarDetails from "./Pages/CarDetails";
import MyBookings from "./Pages/MyBookings";
import Home from "./Pages/Home";
import Footer from "./Components/Footer";
import Cars from "./Pages/Cars";
import Dashboard from "./Pages/Owner/Dashboard";
import AddCar from "./Pages/Owner/AddCar";
import ManageCar from "./Pages/Owner/ManageCars";
import ManageBookings from "./Pages/Owner/ManageBookings";
import Layout from "./Pages/Owner/Layout";
import Login from "./Components/Login";

export default function App() {

  const [showLogin ,setShowLogin]=useState(false)
  const isOwnerpath =useLocation().pathname.startsWith('/owner')
  return (
    <>
    {showLogin && < Login  setShowLogin ={setShowLogin}/>}
    {!isOwnerpath && <Navebar setShowLogin={setShowLogin}/>}

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/car-details/:id' element={<CarDetails/>}/>
      <Route path='/cars' element={<Cars/>}/>
      <Route path='/my-bookings' element={<MyBookings/>}/>

      <Route path="/owner" element={<Layout/>}>
        <Route index element={<Dashboard/>}/>
        <Route path="add-car" element={<AddCar/>}/>
        <Route  path="manage-cars" element={<ManageCar/>}/>
        <Route path="manage-bookings" element={<ManageBookings/>} />

      </Route>
    </Routes>
    

    {!isOwnerpath && <Footer/>}
    
    </>
  )
}