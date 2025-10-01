import { Button } from '@mui/material';
import React, { useState } from 'react'
import QtyBox from '../QtyBox';
import {Rating } from '@mui/material';
import { FaRegHeart } from 'react-icons/fa6'
import { IoGitCompareOutline } from 'react-icons/io5'
import { MdOutlineShoppingCart } from 'react-icons/md';

const ProductDetailsComponent = () => {
    
      const[ProductActionIndex,setProductActionIndex]=useState(null);
  return (
 <>
   <h1 className='text-[30px] font-[600] !mb-2'>Embroidered Satin Saree</h1>
           <div className='flex items-center gap-2'>
            <span className='text-gray-400 text-[13px]'>
              Brands: <span className='font-[500] !text-black'>Sapphire</span>
              </span>

              <Rating name="size-small" defaultValue={4} size="small" readOnly />
              <span className='text-[13px] cursor-pointer'>Review(5)</span>
           </div>

           <div className='flex items-center gap-4 !mt-4'>
               <span className='Old price line-through text-gray-500 text-[16px] font-[400]'>
                2000rs
                </span>
               <span className='price text-primary text-[16px] font-bold'>
                1500rs
                </span>
                <span>Available In Stock:</span>
                <span className='price text-green-600 font-bold'>
                4464 Items
                </span>
              </div>
              <p className='!mt-3 pr-10 mb-5'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
                 when an unknown printer took a galley of type and scrambled it to make a type specimen book.
              </p>
             
             <div className='flex items-center !gap-3 !mt-5'>
                <span className='text-[16px]'>Size:</span>
                <div className='flex items-center gap-1'>
                  <Button className={`
                    !min-w-[40px] !border !border-[rgba(0,0,0,0.2)]
                   ${ProductActionIndex === 0 ? '!bg-primary !text-white' : ''}`}
                  onClick={()=>setProductActionIndex(0)}
                  >S</Button>

                  <Button className={`
                    !min-w-[40px] !border !border-[rgba(0,0,0,0.2)]
                   ${ProductActionIndex === 1 ? '!bg-primary !text-white' : ''}`}
                  onClick={ ()=>setProductActionIndex(1)}
                  >M</Button>

                  <Button className={`
                    !min-w-[40px] !border !border-[rgba(0,0,0,0.2)]
                   ${ProductActionIndex === 2 ? '!bg-primary !text-white' : ''}`}
                  onClick={()=>setProductActionIndex(2)}
                  >L</Button>

                  <Button  className={`
                    !min-w-[40px] !border !border-[rgba(0,0,0,0.2)]
                   ${ProductActionIndex === 3 ? '!bg-primary !text-white' : ''}`}
                  onClick={()=>setProductActionIndex(3)}
                  >XL
                  </Button>
                  </div>
             </div>
               
               <p className='text-[14px] !mt-3 !mb-2 text-[#000]  '>Free shipping (Est delivery time 3-5 working days)</p>
               <div className='flex items-center  gap-4 py-4'>
                   <div className='qtyBoxWrapper w-[70px]  '>
                   <QtyBox/>
                   </div>

                   <Button className='btn-org flex gap-2  '>
                   <MdOutlineShoppingCart className='text-[20px] '/>Add To Cart
                   </Button>
               </div>

               <div className='flex items-center gap-4 !mt-6'>
                <span className='flex items-center gap-3 text-[14px] link cursor-pointer'>
                  <FaRegHeart className='text-[18px]'/> 
                  Add to Wishlist 
                  </span>
                  
                  <span className='flex items-center gap-3 text-[14px] link cursor-pointer'>
                  <IoGitCompareOutline className='text-[18px]'/> 
                  Add to Compare
                  </span>
               </div>
 </>
  )
}

export default ProductDetailsComponent
