import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';           
import 'swiper/css';
import 'swiper/css/navigation';
import { Autoplay, Navigation } from 'swiper/modules';            
import { Link } from 'react-router-dom';
            
const HomeCatSlider = () => {
  return (
    <div className='homeCatSlider pt-5 py-8'>
        <div className='container'>
        <Swiper
        slidesPerView={7}
        spaceBetween={10} 
        modules={[Navigation,Autoplay ]}
        navigation={true}
        autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
        className="mySwiper"
      >
        <SwiperSlide>
            <Link to='/'>
            <div className='item py-7 px-3  bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img src="1category.png"
                className="w-[60px] transition-all"alt="mobile "/>
                <h3 className='text-[15px] font-[500] mt-3'>Fashion </h3>
            </div>
            </Link>
        </SwiperSlide>
         
        <SwiperSlide>
            <Link to='/'>
            <div className='item py-7 px-3  bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img src="2category.png"
                className="w-[60px] transition-all"alt="mobile "/>
                <h3 className='text-[15px] font-[500] mt-3'>Phones </h3>
            </div>
            </Link>
        </SwiperSlide>

        <SwiperSlide>
            <Link to='/'>
            <div className='item py-7 px-3  bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img src="1category.png"
                className="w-[60px] transition-all"alt="mobile "/>
                <h3 className='text-[15px] font-[500] mt-3'>Fashion </h3>
            </div>
            </Link>
        </SwiperSlide>

        <SwiperSlide>
            <Link to='/'>
            <div className='item py-7 px-3  bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img src="3category.png"
                className="w-[60px] transition-all"alt="mobile "/>
                <h3 className='text-[15px] font-[500] mt-3'>Bags </h3>
            </div>
            </Link>
        </SwiperSlide>

        <SwiperSlide>
            <Link to='/'>
            <div className='item py-7 px-3  bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img src="4category.png"
                className="w-[60px] transition-all"alt="mobile "/>
                <h3 className='text-[15px] font-[500] mt-3'>Footwear </h3>
            </div>
            </Link>
        </SwiperSlide>

        <SwiperSlide>
            <Link to='/'>
            <div className='item py-7 px-3  bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img src="5category.png"
                className="w-[60px] transition-all"alt="mobile "/>
                <h3 className='text-[15px] font-[500] mt-3'>Groceries</h3>
            </div>
            </Link>
        </SwiperSlide>

        <SwiperSlide>
            <Link to='/'>
            <div className='item py-7 px-3  bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img src="6category.png"
                className="w-[60px] transition-all"alt="mobile "/>
                <h3 className='text-[15px] font-[500] mt-3'>Beauty </h3>
            </div>
            </Link>
        </SwiperSlide>

        <SwiperSlide>
            <Link to='/'>
            <div className='item py-7 px-3  bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img src="7category.png"
                className="w-[60px] transition-all"alt="mobile "/>
                <h3 className='text-[15px] font-[500] mt-3'>Wellness </h3>
            </div>
            </Link>
        </SwiperSlide>

        <SwiperSlide>
            <Link to='/'>
            <div className='item py-7 px-3  bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img src="8category.png"
                className="w-[60px] transition-all"alt="mobile "/>
                <h3 className='text-[15px] font-[500] mt-3'>Jewellery </h3>
            </div>
            </Link>
        </SwiperSlide>
      
      </Swiper>
        </div>
    </div>
  )
}

export default HomeCatSlider


