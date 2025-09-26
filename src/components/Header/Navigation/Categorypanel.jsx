import React,{useState} from 'react'
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import { IoMdClose } from "react-icons/io";
import CatergoryCollapse from '../../CategoryCollapse';


const Categorypanel = (props) => {
 const toggleDrawer=(newOpen)=>()=>{
  props.setIsOpenCatPanel(newOpen)
 }

 const openSubmenu=(index)=>{
  if(submenuIndex===index){
    setSubmenuIndex(null);
  }
  else{
    setSubmenuIndex(index);
  } 
 }

 const openInnerSubmenu=(index)=>{
  if(innerSubmenuIndex===index){
    setInnerSubmenuIndex(null);
  }
  else{
    setInnerSubmenuIndex(index);
  } 
 }
  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation "className="categoryPanel">

      <h3 className='p-3 text-[16px] font-[500] flex items-center justify-between' >Shop By Categories
        < IoMdClose  
      onClick={toggleDrawer(false)} 
      className='cursor-pointer text-[20px]'/>
      </h3>


    <CatergoryCollapse/>

    </Box>
  );
  return (
    <>
      <Drawer open={props.isOpenCatPanel} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
      </>
  )
}

export default Categorypanel;
