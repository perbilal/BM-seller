import React, { useState } from 'react'
import  Button  from '@mui/material/Button'
import { FaAngleUp } from 'react-icons/fa6'
import { FaAngleDown } from 'react-icons/fa6'

const QtyBox = () => {

  const[qtyVal,setQtyValue]=useState(1);
  const PlusQty=()=>{
    setQtyValue(qtyVal+1)
  }
  const minusQty=()=>{
    if (qtyVal===1)
      {
      
    setQtyValue(1)
    } else
    {
      setQtyValue(qtyVal-1)
    }
 
  }

  return (
    <div className='qtyBox flex items-center relative'>
       <input type="number "className='w-full h-[40px] !p-2 !pl-5 text-[15px] 
       focus:outline-none border border-[rgba(0,0,0,0.2)] rounded-md' Value={qtyVal}/>
  
         <div className='flex items-center flex-col justify-between h-[40px] absolute top-0 right-0
         z-50'>
         <Button className='!min-w-[25px] !w-[25px] !h-[20px] !text-[#000] !rounded-none'
         onClick={PlusQty}>
          <FaAngleUp className='text-[14px] opacity-50'/>
          </Button>
          <Button className='!min-w-[25px] !w-[25px] !h-[20px] !text-[#000] !rounded-none'
         onClick={minusQty}>
        <FaAngleDown className='text-[14px] opacity-50'/>
        </Button>
        
       </div>
    </div>


  )
}

export default QtyBox
