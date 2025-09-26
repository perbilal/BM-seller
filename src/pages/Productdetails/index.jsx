import React, { useState } from 'react';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link } from 'react-router-dom';
import ProductZoom from '../../components/ProductZoom';
import {Rating } from '@mui/material';
import Button from '@mui/material/Button';
import QtyBox from '../../components/QtyBox';
import { FaRegHeart } from 'react-icons/fa6'
import { IoGitCompareOutline } from 'react-icons/io5'
import { MdOutlineShoppingCart } from 'react-icons/md';
import TextField from '@mui/material/TextField';
import ProductSlider from '../../components/ProductSlider';

const Productdetails = () => {

  const[ProductActionIndex,setProductActionIndex]=useState(null);
  const[activeTab,setActiveTab]=useState(0);


  return (
    <>
    <div className='py-5'>
      <div className='container'>
        <Breadcrumbs aria-label="breadcrumb">
          <Link
          underline="hover" 
          color='inherit'
          to="/" 
          className='link transition  !text-[14px]'
          >
            Home
          </Link>
          <Link 
           underline="hover" 
          color='inherit'
          to="/fashion" 
          className='link transition  !text-[14px]'
          >
            Fashion
          </Link>
          <Link 
           underline="hover" 
          color='inherit'
          className='link transition !text-[14px]'
          >
            pink Color Sari
          </Link>
        </Breadcrumbs>
      </div>
      </div>
      <section className='bg-white py-5'>
        <div className='container flex gap-8 items-center'>
          <div className='ProductZoomContainer w-[35%] '>
            <ProductZoom />
          </div>

          <div className='ProductZoomContent w-[60%] pr-10 pl-10'>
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

            </div>
        </div>
         

       <div className='container pt-10 '>
         <div className='flex items-center gap-8 !mb-5'>
          <span className={`'link text-[16px] cursor-pointer font-[500]' ${activeTab===0 && 'text-primary'}`}
          onClick={()=>setActiveTab(0)}> 
            Description</span>
          <span className='link text-[16px] cursor-pointer font-[500]'
          onClick={()=>setActiveTab(1)}>
             Product Details</span>
         <span className='link text-[16px] cursor-pointer font-[500] '
         onClick={()=>setActiveTab(2)}>
           Reviews(5)</span>   
         </div>

         {
          activeTab ===0 &&(
          <div className='shadow-md w-full py-5 px-8 rounded-md'>
           
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sint qui asperiores, 
            necessitatibus quod neque veniam corporis animi nesciunt rerum quos! Voluptatum, cupiditate.
            </p>
           
           <h4>lightweight design</h4>

          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sint qui asperiores, 
          necessitatibus quod neque veniam corporis animi nesciunt rerum quos! Voluptatum, cupiditate.
           </p> 

         <h4>Free Shipping & Return</h4>

         <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sint qui asperiores, 
         necessitatibus quod neque veniam corporis animi nesciunt rerum quos! Voluptatum, cupiditate.
         </p>
         <h4>Money Back Guarntee</h4>

         <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sint qui asperiores, 
         necessitatibus quod neque veniam corporis animi nesciunt rerum quos! Voluptatum, cupiditate.
         </p>
        </div> 
        )}

        {
          activeTab===1 &&(
            <div className='shadow-md w-full py-5 px-8 rounded-md'>
                    <div class="relative overflow-x-auto">
                        <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                            <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                          <tr>
                          <th scope="col" class="px-6 py-3 text-white font-[600]">
                          Product Name
                          </th>
                          <th scope="col" class="px-6 py-3 text-white font-[400]">
                          Category (e.g., Shirt, Pants, Jacket)
                          </th>
                          <th scope="col" class="px-6 py-3 text-white font-[400]">
                          Color/Size
                          </th>
                          <th scope="col" class="px-6 py-3 text-white font-[400]">
                          Price
                          </th>
                      </tr>
                  </thead>
                  <tbody>
                          <tr class="bg-white border-b  border-gray-200">

                        <td class="px-6 py-4 text-black font-[400]">
                                Silk banarsi sari
                          </td>
                        <td class="px-6 py-4 text-black font-[400]">
                        sari
                          </td>
                        <td class="px-6 py-4 text-black font-[400]">
                              Red/Free Size
                          </td>
                        <td class="px-6 py-4 text-black font-[400]">
                              $2999
                          </td>
                      </tr>
                      <tr class="bg-white border-b   border-gray-200">
                          <th scope="row" class="px-6 py-4 font-medium text-black whitespace-nowrap">
                          Silk banarsi sari
                          </th>
                              <td class="px-6 py-4 text-black font-[400]">
                              sari
                                    </td>
                              <td class="px-6 py-4 text-black font-[400]">
                              Red/Free Size
                                    </td>
                              <td class="px-6 py-4 text-black font-[400]">
                                        $1999
                                    </td>
                      </tr>
                      <tr class="bg-white border-b   border-gray-200">
                      <th scope="row" class="px-6 py-4 font-medium text-black whitespace-nowrap">
                      Silk banarsi sari
                          </th>
                          <td class="px-6 py-4 text-black font-[400]">
                          sari
                          </td>
                          <td class="px-6 py-4 text-black font-[400]">
                          Red/Free Size
                          </td>
                          <td class="px-6 py-4 text-black font-[400]">
                              $99
                          </td>
                          </tr>
                  </tbody>
              </table>
          </div>
          </div>
          ) }


          {
            activeTab===2 &&(
              <div className='shadow-md w-[80%] py-5 px-8 rounded-md'>
            <div className='w-full productReviewsContainer'>
                 <h2 className='text-[20px]'>Customer questions & answers</h2>
               
               <div className='reviewSroll w-full max-h-[300px] overflow-y-scroll
               overflow-x-hidden !mt-5 pr-5'>
                <div className='review pt-5 w-full pb-5 border-b border-[rgba(0,0,0,0.2)]     flex items-center justify-between'>
                  <div className='info w-[60%] flex items-center gap-3'>
                    <div className='img w-[80px] h-[80px] overflow-hidden rounded-full !mt-4'>
                      <img src="https://www.goodtimes.com.pk/blogs/wp-content/uploads/2019/07/zainab-1552990810.jpg" className='w-full'/>
                    </div>
                     <div className='w-[80%]'>
                     <h4 className='text-[16px]'>Zainab Abbas</h4> 
                     <h5 className='text-[13px] font-[400] mb-0'>20/4/2025</h5>
                     <p className='!mt-0 !mb-0'>Lorem Ipsum has been the industry's standard dummy
                       text ever since the 1500s, when an unknown printer took a galley of 
                      type and scrambled it to make a type specimen book.</p>
                     </div>
                  </div>
                  <Rating name="size-small" defaultValue={4}  readOnly />
                </div>

                <div className='review w-full  pt-5 pb-5 border-b border-[rgba(0,0,0,0.2)] flex items-center justify-between'>
                  <div className='info w-[60%] flex items-center gap-3'>
                    <div className='img w-[80px] h-[80px] overflow-hidden rounded-full !mt-4'>
                      <img src="https://www.goodtimes.com.pk/blogs/wp-content/uploads/2019/07/zainab-1552990810.jpg" className='w-full'/>
                    </div>
                     <div className='w-[80%]'>
                     <h4 className='text-[16px]'>Zainab Abbas</h4> 
                     <h5 className='text-[13px] font-[400] mb-0'>20/4/2025</h5>
                     <p className='!mt-0 !mb-0'>Lorem Ipsum has been the industry's standard dummy
                       text ever since the 1500s, when an unknown printer took a galley of 
                      type and scrambled it to make a type specimen book.</p>
                     </div>
                  </div>
                  <Rating name="size-small" defaultValue={4}  readOnly />
                </div>
                <div className='review w-full pt-5 pb-5 border-b border-[rgba(0,0,0,0.2)] flex items-center justify-between'>
                  <div className='info w-[60%] flex items-center gap-3'>
                    <div className='img w-[80px] h-[80px] overflow-hidden rounded-full !mt-4'>
                      <img src="https://www.goodtimes.com.pk/blogs/wp-content/uploads/2019/07/zainab-1552990810.jpg" className='w-full'/>
                    </div>
                     <div className='w-[80%]'>
                     <h4 className='text-[16px]'>Zainab Abbas</h4> 
                     <h5 className='text-[13px] font-[400] mb-0'>20/4/2025</h5>
                     <p className='!mt-0 !mb-0'>Lorem Ipsum has been the industry's standard dummy
                       text ever since the 1500s, when an unknown printer took a galley of 
                      type and scrambled it to make a type specimen book.</p>
                     </div>
                  </div>
                  <Rating name="size-small" defaultValue={4}  readOnly />
                </div>
                <div className='review w-full pt-5 pb-5 border-b border-[rgba(0,0,0,0.2)] flex items-center justify-between'>
                  <div className='info w-[60%] flex items-center gap-3'>
                    <div className='img w-[80px] h-[80px] overflow-hidden rounded-full !mt-4'>
                      <img src="https://www.goodtimes.com.pk/blogs/wp-content/uploads/2019/07/zainab-1552990810.jpg" className='w-full'/>
                    </div>
                     <div className='w-[80%]'>
                     <h4 className='text-[16px]'>Zainab Abbas</h4> 
                     <h5 className='text-[13px] font-[400] mb-0'>20/4/2025</h5>
                     <p className='!mt-0 !mb-0'>Lorem Ipsum has been the industry's standard dummy
                       text ever since the 1500s, when an unknown printer took a galley of 
                      type and scrambled it to make a type specimen book.</p>
                     </div>
                  </div>
                  <Rating name="size-small" defaultValue={4}  readOnly />
                </div>
                 
               </div>
               
                   <br/>

                   <div className='reviewForm bg-[#fafafa] p-4 rounded-md'>
                    <h2 className='text-[18px]'>Add a Review</h2>
                    <form className='w-full !mt-5'>
                    <TextField
                          id="outlined-multiline-flexible"
                          label="Write a Review"
                          className='w-full'
                          multiline
                          rows={4}
                        />
                        <br/> <br/>
                          <Rating name="size-small" defaultValue={4} size="small"/>

                          <div className='flex items-center !mt-5'>
                            <Button className='btn-org'>Submit Review</Button>
                          </div>
                    </form>
                  
                   </div>
                     
              </div>
              </div> 
                     
                
         ) }

       </div>

       <div className='conatiner pt-8'>
            <h3  className="text-[20px] font-[500] pl-7 mb-1">Related product</h3>
            <ProductSlider items={6}/>
            </div>
              
      </section>
      </>
  );
};

export default Productdetails;
