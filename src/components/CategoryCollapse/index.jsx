import { Button } from '@mui/material'
import React, { useState } from 'react'
import { CiCircleMinus } from 'react-icons/ci'
import { FaRegSquarePlus } from 'react-icons/fa6'
import { Link } from 'react-router-dom'

const CatergoryCollapse = () => {
     const[submenuIndex,setSubmenuIndex]=useState(null);
      const[innerSubmenuIndex,setInnerSubmenuIndex]=useState(null);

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
  return (
       <>
       <div className='scroll'>
        <ul className='w-full'>
          <li className='list-none flex items-center relative flex-col'>
          <Link to="/" className='w-full'>
            <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
              Fashion
              </Button>  </Link>
            {
              submenuIndex===0?
              < CiCircleMinus className='absolute top-[10px] right-[15px] cursor-pointer'
              onClick={()=>openSubmenu(0)}
              />
              :
              
              < FaRegSquarePlus  className='absolute top-[10px] right-[15px] cursor-pointer'
            onClick={()=>openSubmenu(0)}/>
            }

              {
                 submenuIndex===0 &&(
               <ul className='submenu w-full pl-3'>
              <li className='list-none relative mb-2'>
              <Link to="/">
              <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
                Apparel
                </Button>
                </Link>
                { innerSubmenuIndex===0?
              < CiCircleMinus className='absolute top-[10px] right-[15px] cursor-pointer'
              onClick={()=>openInnerSubmenu(0)}
              />
              :
              
              < FaRegSquarePlus  className='absolute top-[10px] right-[15px] cursor-pointer'
            onClick={()=>openInnerSubmenu(0)}/>
            }
              {
                innerSubmenuIndex===0 &&(
                  <ul className=' inner_submenu  w-full pl-3'>
                  <li className='list-none relative mb-2'>
                  <Link to="/" className=' link w-full !text-left !justify-start !px-3 transition text-[14px]]'
                  >Smart tablet</Link>
                  </li>
                  <li className='list-none relative mb-2'>
                  <Link to="/" className=' link w-full !text-left !justify-start !px-3 transition text-[14px]]'
                  >crapet t-shirt</Link>
                  </li>
                  <li className='list-none relative mb-2'>
                  <Link to="/" className=' link w-full !text-left !justify-start !px-3 transition text-[14px]]'
                  >leather watch</Link>
                  </li>
                  <li className='list-none relative mb-2'>
                  <Link to="/" className=' link w-full !text-left !justify-start !px-3 transition text-[14px]]'
                  >Rolling Diamond</Link>
                  </li> 
                </ul>
                )
              }
            </li>
            </ul>
              )}
          </li>

          <li className='list-none flex items-center relative flex-col'>
          <Link to="/" className='w-full'>
            <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
              Outerwear
              </Button>  </Link>
            {
              submenuIndex===1?
              < CiCircleMinus className='absolute top-[10px] right-[15px] cursor-pointer'
              onClick={()=>openSubmenu(1)}
              />
              :
              
              < FaRegSquarePlus  className='absolute top-[10px] right-[15px] cursor-pointer'
            onClick={()=>openSubmenu(1)}/>
            }

              {
                 submenuIndex===1 &&(
               <ul className='submenu w-full pl-3'>
              <li className='list-none relative mb-2'>
              <Link to="/">
              <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
                Apparel
                </Button>
                </Link>
                { innerSubmenuIndex===1?
              < CiCircleMinus className='absolute top-[10px] right-[15px] cursor-pointer'
              onClick={()=>openInnerSubmenu(1)}
              />
              :
              
              < FaRegSquarePlus  className='absolute top-[10px] right-[15px] cursor-pointer'
            onClick={()=>openInnerSubmenu(1)}/>
            }
              {
                innerSubmenuIndex===1 &&(
                  <ul className=' inner_submenu  w-full pl-3'>
                  <li className='list-none relative mb-2'>
                  <Link to="/" className=' link w-full !text-left !justify-start !px-3 transition text-[14px]]'
                  >Smart tablet</Link>
                  </li>
                  <li className='list-none relative mb-2'>
                  <Link to="/" className=' link w-full !text-left !justify-start !px-3 transition text-[14px]]'
                  >crapet t-shirt</Link>
                  </li>
                  <li className='list-none relative mb-2'>
                  <Link to="/" className=' link w-full !text-left !justify-start !px-3 transition text-[14px]]'
                  >leather watch</Link>
                  </li>
                  <li className='list-none relative mb-2'>
                  <Link to="/" className=' link w-full !text-left !justify-start !px-3 transition text-[14px]]'
                  >Rolling Diamond</Link>
                  </li> 
                </ul>
                )
              }

          
            </li>
            </ul>

              )}
          
            
          </li>
           
          <li className='list-none flex items-center relative flex-col'>
           
            <Link to="/beauty" className='w-full'>
              <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
           Beauty
          </Button>
             </Link>
     {
        submenuIndex === 2 ?
      <CiCircleMinus className='absolute top-[10px] right-[15px] cursor-pointer'
        onClick={() => openSubmenu(2)}
      />
      :
      <FaRegSquarePlus className='absolute top-[10px] right-[15px] cursor-pointer'
        onClick={() => openSubmenu(2)} />
  }

  {
    submenuIndex === 2 && (
      <ul className='submenu w-full pl-3'>
        <li className='list-none relative mb-2'>
          <Link to="/beauty/skincare" className='w-full'>
            <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
              Skincare
            </Button>
          </Link>
        </li>
        <li className='list-none relative mb-2'>
          <Link to="/beauty/makeup" className='w-full'>
            <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
              Makeup
            </Button>
          </Link>
        </li>
      </ul>
    )
  }
         </li>

         <li className='list-none flex items-center relative flex-col'> 
           <Link to="/bags" className='w-full'>
             <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
          Bags
         </Button>
            </Link>
    {
       submenuIndex === 3 ?
     <CiCircleMinus className='absolute top-[10px] right-[15px] cursor-pointer'
       onClick={() => openSubmenu(3)}
     />
     :
     <FaRegSquarePlus className='absolute top-[10px] right-[15px] cursor-pointer'
       onClick={() => openSubmenu(3)} />
 }

 {
   submenuIndex === 3 && (
     <ul className='submenu w-full pl-3'>
       <li className='list-none relative mb-2'>
         <Link to="/bags/Men_Bags" className='w-full'>
           <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
             Men Bags
           </Button>
         </Link>
       </li>
       <li className='list-none relative mb-2'>
         <Link to="/bags/women_bags" className='w-full'>
           <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
             Women Bags
           </Button>
         </Link>
       </li>
     </ul>
   )
 }
        </li>

        <li className='list-none flex items-center relative flex-col'> 
           <Link to="/Footwear" className='w-full'>
             <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
          Footwear
         </Button>
            </Link>
    {
       submenuIndex === 4 ?
     <CiCircleMinus className='absolute top-[10px] right-[15px] cursor-pointer'
       onClick={() => openSubmenu(4)}
     />
     :
     <FaRegSquarePlus className='absolute top-[10px] right-[15px] cursor-pointer'
       onClick={() => openSubmenu(4)} />
 }

 {
   submenuIndex === 4 && (
     <ul className='submenu w-full pl-3'>
       <li className='list-none relative mb-2'>
         <Link to="/Footwear/Men_shoes" className='w-full'>
           <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
             Men Shoes
           </Button>
         </Link>
       </li>
       <li className='list-none relative mb-2'>
         <Link to="/Footwear/women_Shoes" className='w-full'>
           <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
             Women Shoes
           </Button>
         </Link>
       </li>
     </ul>
   )
 }
        </li>
             
        <li className='list-none flex items-center relative flex-col'> 
           <Link to="/Groceries" className='w-full'>
             <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
          Groceries
         </Button>
            </Link>
    {
       submenuIndex === 5 ?
     <CiCircleMinus className='absolute top-[10px] right-[15px] cursor-pointer'
       onClick={() => openSubmenu(5)}
     />
     :
     <FaRegSquarePlus className='absolute top-[10px] right-[15px] cursor-pointer'
       onClick={() => openSubmenu(5)} />
 }

 {
   submenuIndex === 5 && (
     <ul className='submenu w-full pl-3'>
       <li className='list-none relative mb-2'>
         <Link to="/Groceries/Men_shoes" className='w-full'>
           <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
             Men Shoes
           </Button>
         </Link>
       </li>
       <li className='list-none relative mb-2'>
         <Link to="/Groceries/women_Shoes" className='w-full'>
           <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
             Women Shoes
           </Button>
         </Link>
       </li>
     </ul>
   )
 }
        </li>
          
        <li className='list-none flex items-center relative flex-col'> 
           <Link to="/ Wellness" className='w-full'>
             <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
          Wellness
         </Button>
            </Link>
    {
       submenuIndex === 6 ?
     <CiCircleMinus className='absolute top-[10px] right-[15px] cursor-pointer'
       onClick={() => openSubmenu(6)}
     />
     :
     <FaRegSquarePlus className='absolute top-[10px] right-[15px] cursor-pointer'
       onClick={() => openSubmenu(6)} />
 }

 {
   submenuIndex === 6 && (
     <ul className='submenu w-full pl-3'>
       <li className='list-none relative mb-2'>
         <Link to="/ Wellness/Fitness Equipment" className='w-full'>
           <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
           Fitness Equipment
           </Button>
         </Link>
       </li>
       <li className='list-none relative mb-2'>
         <Link to="/ Wellness/Personal Care" className='w-full'>
           <Button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.7)]'>
           Personal Care
           </Button>
         </Link>
       </li>
     </ul>
   )
 }
        </li>

        </ul>
       </div>
            </>
  )
}

export default CatergoryCollapse
