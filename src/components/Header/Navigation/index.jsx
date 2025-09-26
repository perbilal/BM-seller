import  Button  from '@mui/material/Button'
import React, { useState } from 'react'
import { IoMenu } from "react-icons/io5";
import { FaAngleDown } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { IoRocketSharp } from "react-icons/io5";
import Categorypanel from './Categorypanel';
import "../Navigation/style.css";

const Navigation = () => {
    
  const [isOpenCatPanel,setIsOpenCatPanel]=useState(false);
    const openCategorypanel=()=>{
      setIsOpenCatPanel(true);
    }
  return (
   <>
    <nav>
      <div  className='Container flex items-center justify-end gap-8'>
        <div className='Col_1 w-[20%]' >
          <Button  className="!text-black gap-2 w-full" onClick={openCategorypanel}><IoMenu/>Shop By Categories 
          <FaAngleDown className='text-[14px] ml-auto font-bold '/></Button>
        </div>
        <div className='Col_2 w-[60%]'>
         <ul className='flex items-center gap-5 nav'>
          <li className='list-none'>
            <Link to="/" className="link transition text-[14px] font-[500]">
            <Button className='link transition  !font-[500] !text-[rgba(0,0,0,0.7)]
            hover:!text-[#ff5252]'>Home</Button>
            </Link>
          </li>
          <li className='list-none'>
            <Link to="/" className="link transition text-[14px] font-[500]">
            <Button className='link transition  !font-[500] !text-[rgba(0,0,0,0.7)]
            hover:!text-[#ff5252]'>Electronic
            </Button></Link>
          </li>
          <li className='list-none relative'>
            <Link to="/" className="link transition text-[14px] font-[500]">
            <Button className='link transition  !font-[500] !text-[rgba(0,0,0,0.7)]
            hover:!text-[#ff5252]'>Fahion
            </Button></Link>
         

          <div className='submenu absolute top-[120%] left-[0%] min-w-[200px]
           bg-white shadow-md opacity-0 transition-all'>
            <ul>
            
              <li className='list-none w-full relative'>
              <Link to="/" className='w-full'>
                   <Button className='!text-[rgba(0,0,0,0.8)]  w-full !text-left
                    !justify-start !rounded-none'>Men</Button>  
                     </Link>  

                      <div className='submenu absolute top-[0%] left-[100%] min-w-[200px]
           bg-white shadow-md opacity-0 transition-all'>
            <ul>
            
              <li className='list-none w-full'>
              <Link to="/" className='w-full'>
                   <Button className='text-[rgba(0,0,0,0.8)]  w-full !text-left
                    !justify-start !rounded-none'>T-shirt</Button>  
                     </Link>    
              </li>
             
              <li className='list-none  w-full'>
              <Link to="/" className='w-full'>
                   <Button className='text-[rgba(0,0,0,0.8)]  w-full !text-left 
                   !justify-start !rounded-none'>footwear</Button> 
                    </Link>      
              </li>
              <li className='list-none  w-full'>
              <Link to="/" className='w-full'>
                   <Button className='text-[rgba(0,0,0,0.8)]  w-full !text-left 
                   !justify-start !rounded-none'>shoes</Button>
                    </Link>       
              </li>
              <li className='list-none  w-full'>
              <Link to="/" className='w-full'>
                   <Button className='text-[rgba(0,0,0,0.8)]  w-full !text-left
                    !justify-start !rounded-none'>
                      scarps</Button> 
                      </Link>      
              </li>
              <li className='list-none  w-full'>
              <Link to="/" className='w-full'>
                   <Button className='text-[rgba(0,0,0,0.8)]  w-full !text-left 
                   !justify-start !rounded-none'>
                    glasses</Button> 
                    </Link> 

              </li>
            </ul>
          </div>  
              </li>
             
              <li className='list-none  w-full'>
              <Link to="/" className='w-full'>
                   <Button className='!text-[rgba(0,0,0,0.8)]  w-full !text-left 
                   !justify-start !rounded-none'>Women</Button> 
                    </Link>      
              </li>
              <li className='list-none  w-full'>
              <Link to="/" className='w-full'>
                   <Button className='!text-[rgba(0,0,0,0.8)]  w-full !text-left 
                   !justify-start !rounded-none'>Boys</Button>
                    </Link>       
              </li>
              <li className='list-none  w-full'>
              <Link to="/" className='w-full'>
                   <Button className='!text-[rgba(0,0,0,0.8)]  w-full !text-left
                    !justify-start !rounded-none'>
                      Kids</Button> 
                      </Link>      
              </li>
              <li className='list-none  w-full'>
              <Link to="/" className='w-full'>
                   <Button className='!text-[rgba(0,0,0,0.8)]  w-full !text-left 
                   !justify-start !rounded-none'>
                    Girls</Button> 
                    </Link> 

              </li>
            </ul>
          </div>
          </li>
          <li className='list-none'>
            <Link to="/" className="link transition text-[14px] font-[500]">
            <Button className='link transition  !font-[500] !text-[rgba(0,0,0,0.7)]
            hover:!text-[#ff5252]'>Gadgets
            </Button></Link>
          </li>
          <li className='list-none'>
            <Link to="/" className="link transition text-[14px] font-[500]">
            <Button className='link transition  !font-[500] !text-[rgba(0,0,0,0.7)]
            hover:!text-[#ff5252]'>Toys
            </Button></Link>
          </li>
          <li className='list-none'>
            <Link to="/" className="link transition text-[14px] font-[500]">
            <Button className='link transition  !font-[500] !text-[rgba(0,0,0,0.7)]
            hover:!text-[#ff5252]'>stationary
            </Button></Link>
          </li>
          <li className='list-none'>
            <Link to="/" className="link transition text-[14px] font-[500]">
            <Button className='link transition  !font-[500] !text-[rgba(0,0,0,0.7)]
            hover:!text-[#ff5252]'>Cosmatics</Button>
            </Link>
          </li>
          <li className='list-none'>
            <Link to="/" className="link transition text-[14px] font-[500]">
            <Button className='link transition  !font-[500] !text-[rgba(0,0,0,0.7)]
            hover:!text-[#ff5252]'>jewllery</Button>
            </Link>
          </li>
         </ul>
        </div>
        <div className='Col_3 w-[18%]'>
         <p className='text-[14px] font-[500] flex items-center gap-3 mb-0 mt-0 '>
          <IoRocketSharp className='text-[17px]'/>Free Islamabad Delivery</p>
        </div>
      </div>
    </nav>

    {/* This is a single-line comment*/}
   <Categorypanel  isOpenCatPanel={isOpenCatPanel}
   setIsOpenCatPanel={setIsOpenCatPanel}/>
   </>
  
  )
}

export default Navigation;
