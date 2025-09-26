import React, { useState } from 'react'
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import "../Sidebar/style.css" 
import { Collapse } from 'react-collapse';
import { FaAngleDown } from 'react-icons/fa6';
import { Button } from '@mui/material';
import { FaAngleUp } from 'react-icons/fa6';
import RangeSlider from 'react-range-slider-input'
import 'react-range-slider-input/dist/style.css'
import Rating from '@mui/material/Rating';

export const Sidebar = () => {
    const [isOpenCategoryFilter, setIsOpenCategoryFilter]= useState(true);
    const [isOpenAvailFilter, setIsOpenAvailFilter]= useState(true);
    const [isOpenSizFilter, setIsOpenSizFilter]= useState(true);
  return (
    <aside className='sidebar py-5'>
       <div className='box'>
        <h3 className=' w-full mb-3 text-[14px] font-[600] flex items-center pr-3'>Filter by Categories
            <Button className='!w-[30px] !h-[30px] !min-w-[30px] !rounded-full !ml-auto !text-[#000]' onClick={() =>setIsOpenCategoryFilter(!isOpenCategoryFilter)}>
               {
                isOpenCategoryFilter===true ?<FaAngleUp/>: <FaAngleDown/>
               }
            </Button>
        </h3>

        <Collapse isOpened={isOpenCategoryFilter}>
       <div className='scroll px-3   relative -left-[12]'>
          <FormControlLabel control={<Checkbox size='small'/>} label="Fashion" className='w-full' />
          <FormControlLabel control={<Checkbox size='small'/>} label="Electronic" className='w-full' />
          <FormControlLabel control={<Checkbox size='small'/>} label="Outwear"  className='w-full'/>
          <FormControlLabel control={<Checkbox size='small'/>} label="Beauty"  className='w-full'/>
          <FormControlLabel control={<Checkbox size='small'/>} label="Footwear"  className='w-full'/>
          <FormControlLabel control={<Checkbox size='small'/>} label="Groceries" className='w-full' />
          <FormControlLabel control={<Checkbox size='small'/>} label="Wellness" className='w-full' />
          <FormControlLabel control={<Checkbox size='small'/>} label="Groceries" className='w-full' />
       </div>
       </Collapse>
       </div>



       <div className='box'>
        <h3 className=' w-full mb-3 text-[14px] font-[600] flex items-center pr-3'>Availability
            <Button className='!w-[30px] !h-[30px] !min-w-[30px] !rounded-full !ml-auto !text-[#000]' onClick={() =>setIsOpenAvailFilter(!isOpenAvailFilter)}>
               {
                isOpenAvailFilter===true ?<FaAngleUp/>: <FaAngleDown/>
               }
            </Button>
        </h3>

        <Collapse isOpened={isOpenAvailFilter}>
       <div className='scroll px-3   relative -left-[12]'>
          <FormControlLabel control={<Checkbox size='small'/>} label="Available (20)" className='w-full' />
          <FormControlLabel control={<Checkbox size='small'/>} label="InStock (17)" className='w-full' />
          <FormControlLabel control={<Checkbox size='small'/>} label="Not Avilable (5)" className='w-full' />     
       </div>
       </Collapse>
       </div>


       <div className='box mt-3'>
        <h3 className=' w-full mb-3 text-[14px] font-[600] flex items-center pr-3'>Size
            <Button className='!w-[30px] !h-[30px] !min-w-[30px] !rounded-full !ml-auto !text-[#000]' onClick={() =>setIsOpenSizFilter(!isOpenSizFilter)}>
               {
                isOpenSizFilter===true ?<FaAngleUp/>: <FaAngleDown/>
               }
            </Button>
        </h3>

        <Collapse isOpened={isOpenSizFilter}>
       <div className='scroll px-3   relative -left-[12]'>
          <FormControlLabel control={<Checkbox size='small'/>} label="Small " className='w-full' />
          <FormControlLabel control={<Checkbox size='small'/>} label="Medium" className='w-full' />
          <FormControlLabel control={<Checkbox size='small'/>} label="Large" className='w-full' />     
          <FormControlLabel control={<Checkbox size='small'/>} label="XL" className='w-full' />   
          <FormControlLabel control={<Checkbox size='small'/>} label="XXL" className='w-full' />   
       </div>
       </Collapse>
       </div>

       <div className='box !mt-4'>
       <h3 className=' w-full mb-3 text-[14px] font-[600] flex items-center pr-3'>
       Filter By Price
        </h3>
          <RangeSlider className=' !mt-3'/>
          <div className='flex !pt-4  pb-2 Price-Range'>
            <span className='text-[13px]'>
                From:<strong className='text-dark'>Rs:{100}</strong>
            </span>
            <span className='ml-auto text-[13px]'>
            From:<strong className='text-dark'>Rs:{5000}</strong>
            </span>
          </div>
       </div>

       <div className='box !mt-4'>
       <h3 className=' w-full mb-3 text-[14px] font-[600] flex items-center pr-3'>
       Filter By Rating

        </h3>
       <div className='w-full'>
       <Rating name="size-small" defaultValue={5} size="small" readOnly />
       </div>
       <div className='w-full'>
       <Rating name="size-small" defaultValue={4} size="small" readOnly />
       </div>
       <div className='w-full'>
       <Rating name="size-small" defaultValue={3} size="small" readOnly />
       </div>
       <div className='w-full'>
       <Rating name="size-small" defaultValue={2} size="small" readOnly />
       </div>
       <div className='w-full'>
       <Rating name="size-small" defaultValue={1} size="small" readOnly />
       </div>
       </div>
    </aside>
  )
}

export default Sidebar
