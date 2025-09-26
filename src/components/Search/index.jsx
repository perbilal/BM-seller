import React from 'react'
import '../Search/style.css'
import Button from '@mui/material/Button';
import { IoIosSearch } from "react-icons/io"
const Search = () => {
  return (
    <div className='searchBox w-[100%] h-[50px] bg-[#e5e5e5] rounded-[5px] relative p-3'>
        <input type='text' placeholder='Search for products.. 'className='w-full h-[30px] focus:outline-none bg-inherit text-[15px]' />
        <Button className='!absolute top-[7px] right-[5px] z-50 w-[37px] !min-w-[37px] h-[37px]
        !rounded-full !text-black'><IoIosSearch className='text-black size-[22px]'/></Button>
    </div>
  )
}

export default Search
