import React from 'react'
import { IoMdTime } from 'react-icons/io'
import { Link } from 'react-router-dom'
import { IoIosArrowForward } from 'react-icons/io'
const BlogItem = () => {
  return (
    <div className='BlogItem group '>
        <div className='imgWrapper w-full overflow-hidden rounded-md cursor-pointer relative'>
            <img src="new1.jpg" className="w-full transition-all 
            group-hover:scale-105 group-hover:rotate-1" alt="blog" />

            <span className='flex items-center justify-center text-white absolute bottom-[15px]
            right-[15px] z-50 bg-primary rounded-md p-1 text-[10px] font-[400px] gap-1'>
              <IoMdTime className='text-[14px]'/>5 March 2023
            </span>
        </div>
      <div className='info py-4'>
       <h2 className='text-[20px] font-[600px] text-black'>
        <Link to="/" className='link'>Hello,brothers and sisters</Link>
       </h2>
      <p className='text-[12px] font-[300px] text-[rgba(0,0,0,0.8)] !mb-4'>please try to understand buy something here.
        we will give you a cute discount...
      </p>
      <Link className='link font-[500px] flex items-center gap-1'>Read more <IoIosArrowForward/></Link>
      </div>
    </div>
  )
}

export default BlogItem
