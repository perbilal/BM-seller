import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Productlisting from "./pages/Productlisting";
import Productdetails from "./pages/Productdetails";
import Login from "./pages/Login";
import Register from "./pages/Register";

import { MyProvider } from "./context/MyContext"; 
import { MyContext } from "./context/MyContext"; 
import CartDrawer from "./components/Drawer/CartDrawer"; 
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import { ProductZoom } from "./components/ProductZoom";
import { IoCloseSharp } from "react-icons/io5";
import ProductDetailsComponent from "./components/ProductDetails";
import { useContext } from "react";

function ProductDetailsDialog() {
  const {
    openProductDetailsModel,
    fullWidth,
    maxWidth,
    handleCloseProductDetailsModel,
  } = useContext(MyContext);

  return (
    <Dialog
      open={openProductDetailsModel}
      fullWidth={fullWidth}
      maxWidth={maxWidth}
      onClose={handleCloseProductDetailsModel}
      className="ProductDetailsModel"
    >
      <DialogContent>
        <div className="flex items-center w-full ProductDetailsModelContainer relative">
          <Button
            className="!w-[40px] !h-[40px] !min-w-[40px] !rounded-full !text-[#000]
              !absolute top-[10px] right-[10px] !bg-[#f1f1f1]"
            onClick={handleCloseProductDetailsModel}
          >
            <IoCloseSharp className="text-[20px]" />
          </Button>
          <div className="col1 w-[40%] px-3">
            <ProductZoom />
          </div>

          <div className="col2 w-[60%] py-8 px-8 pr-16 productContent">
            <ProductDetailsComponent />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function App() {
  return (
    <BrowserRouter>
      <MyProvider>

      <Header onCartClick={() => toggleDrawer(true)} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Productlisting" element={<Productlisting />} />
          <Route path="/Product/:id" element={<Productdetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
        <Footer />
          {/* Drawer Component */}
          <CartDrawer open={cartOpen} toggleDrawer={toggleDrawer} />
        <ProductDetailsDialog />
      </MyProvider>
    </BrowserRouter>
  );
}

export default App;
