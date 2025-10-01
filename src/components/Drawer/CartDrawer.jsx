import React from "react";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";

const CartDrawer = ({ open, toggleDrawer }) => {
  return (
    <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
      <div className="w-[400px] p-5">
        <h2 className="text-xl font-bold mb-4">Your Cart</h2>
        <p>Cart items will go here...</p>
        <Button variant="contained" className="mt-4" onClick={toggleDrawer(false)}>
          Close
        </Button>
      </div>
    </Drawer>
  );
};

export default CartDrawer;
