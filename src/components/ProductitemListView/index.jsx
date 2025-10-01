import React, { useContext } from 'react'
import "../Productitem/style.css"
import { Link } from 'react-router-dom';
import Rating from '@mui/material/Rating';
import Button  from '@mui/material/Button';
import { FaRegHeart } from "react-icons/fa6";
import { GoGitCompare } from "react-icons/go";
import { MdOutlineShoppingCart, MdOutlineZoomInMap } from "react-icons/md";
import { MyContext } from "../../context/MyContext";

const Productitem = () => {
    const context = useContext(MyContext); 
  return (
    <div className='Productitem relative group shadow-lg rounded-md overflow-hidden border-0.5 border-[rgba(0,0,0,0.9)]  flex items-center'>
  
    {/* Image Wrapper */}
    <div className='imgWrapper w-[30%] overflow-hidden rounded-md relative'>
        <Link to={"/"}>
        <div className='img h-[220px] overflow-hidden'>
      <img
        src="https://www.jiomart.com//images/product/original/rvztadg7bg/ddg-women-printed-pocket-kurti-product-images-rvztadg7bg-0-202502061228.jpg?im=Resize=(280,280)"
        alt="suit"
        className='w-full'
      />
         <img
        src="https://www.jiomart.com/images/product/original/rvztadg7bg/ddg-women-printed-pocket-kurti-product-images-rvztadg7bg-2-202502061228.jpg?im=Resize=(600,750)"
        alt="trouser"
        className='w-full absolute transition-all duration-500 top-0 left-0
         opacity-0 group-hover:opacity-100 group-hover:scale-105'
      />
      </div>
      </Link>
      <span className='discount flex item-center absolute top-[10px] left-[10px] z-50
        bg-primary text-white rounded-lg p-2 text-[12px] font-[400]'>
        10%
      </span>

         {/* Actions */}
    <div className='actions absolute top-[-200px] right-[5px] z-50 flex items-center
      gap-2 flex-col w-[50px] transition-all duration-300 group-hover:top-[10px]'>
      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !rounded-full
        text-black  !bg-white hover:!bg-primary hover:text-white"
        onClick={()=>context.setOpenProductDetailsModel(true)}>
        <MdOutlineZoomInMap className='text-[18px]  text-black ' />
      </Button>
  
      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !rounded-full
        text-black  !bg-white hover:!bg-primary hover:text-white">
        <FaRegHeart className='text-[18px] text-black ' />
      </Button>
  
      <Button className="!w-[35px] !h-[35px] !min-w-[35px] !rounded-full
        text-black  !bg-white hover:!bg-primary hover:text-white">
        <GoGitCompare className='text-[18px]  text-black ' />
      </Button>
    </div>
    
    </div>
  
 
  
    {/* Info */}
    <div className='info px-8 p-3 py-4 w-[75%]'>
      <h6 className='text-[14px]  !font-[400]'>
        <Link to="/" className='link transition-all'>DDG printed suit</Link>
      </h6>
      <h3 className='text-[18px] title !mt-1 font-[500] !mb-2 text-[rgba(0,0,0,0.9)]'>
        <Link to="/" className='link transition-all'>
          DDG Women Printed Pocket Kurti
        </Link>
      </h3>

      <p className='tex-[13px] !mb-3'>Elevate your everyday style with this elegant DDG printed suit.
         Designed with a vibrant floral pattern, this kurti combines comfort and fashion effortlessly. 
    </p>


      <Rating name="size-small" defaultValue={4} size="small" readOnly />
      <div className='flex items-center gap-4'>
        <span className='Old price line-through text-[14px] font-[400]'>Original Price: 2000rs</span>
        <span className='price text-primary font-bold'>Now: 1500rs (10% OFF)</span>
      </div>
         
         <div className='!mt-3'>
          <Button className='btn-org !gap-3'> <MdOutlineShoppingCart />Add to Cart</Button>
          </div>
      
    </div>
  </div>
  
  )
}

export default Productitem;
