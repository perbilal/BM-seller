import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation,Autoplay } from 'swiper/modules';


const Homeslider = () => {
  return (
    <div className='homeSlider  py-3 overflow-hidden h-[300px] '>
      <div className='container px-4 mx-auto '>
      <Swiper spaceBetween={10}
       modules={[Navigation,Autoplay]}
       navigation={true}
       autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
       className="sliderHome "
      style={{height:"450px"}}>
       
       <SwiperSlide>
        <div className='item rounded-[20px] overflow-hidden'>
        <img src="https://serviceapi.spicezgold.com/download/1748955932914_NewProject(1).jpg" 
        alt="hello" className='w-full  '/>
        </div>
        </SwiperSlide>
        <SwiperSlide>
        <div className='item rounded-[20px] overflow-hidden'>
          <img src="https://serviceapi.spicezgold.com/download/1748955943280_1723967638078_slideBanner1.6bbeed1a0c8ffb494f7c.jpg" 
          alt="hello" className='w-full '/>
           </div>
          </SwiperSlide>
        <SwiperSlide>
        <div className='item rounded-[20px] overflow-hidden'>
          <img src="/new4.jpg" alt="hello" className='w-full '/>
          </div>
          </SwiperSlide>
        <SwiperSlide>
        <div className='item rounded-[20px] overflow-hidden'>
          <img src="/new3.jpg" alt="hello" className='w-full'/>
          </div>
          </SwiperSlide>
        <SwiperSlide> 
          <div className='item rounded-[20px] overflow-hidden'>
          <img src="/new2.jpg" alt="hello" className='w-full'/>
          </div>
          </SwiperSlide>
        <SwiperSlide>
        <div className='item rounded-[20px] overflow-hidden'>
          <img src="/new.jpg " alt="hello" className='w-full '/>
          </div>
          </SwiperSlide>
        <SwiperSlide>
        <div className='item rounded-[20px] overflow-hidden'>
          <img src="/new1.jpg" alt="hello" className='w-full '/>
          </div>
          </SwiperSlide>
      </Swiper>
    
      </div>
    </div>
  )
}

  export default Homeslider;
