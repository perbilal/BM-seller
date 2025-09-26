import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation} from 'swiper/modules';
import Productitem from '../Productitem';
const ProductSlider = (props) => {
  return (
   <div className='ProductSlider py-3 bg-white'>
   <Swiper
  slidesPerView={props.items}
    spaceBetween={10}
       modules={[Navigation]}
       navigation={true}
       className="sliderHome "
       >
        <SwiperSlide>
            <Productitem/>
        </SwiperSlide>

        <SwiperSlide>
            <Productitem/>
        </SwiperSlide>

        <SwiperSlide>
            <Productitem/>
        </SwiperSlide>

        <SwiperSlide>
            <Productitem/>
        </SwiperSlide>

        <SwiperSlide>
            <Productitem/>
        </SwiperSlide>

        <SwiperSlide>
            <Productitem/>
        </SwiperSlide>

        <SwiperSlide>
            <Productitem/>
        </SwiperSlide>
       </Swiper>
   </div>
  )
}

export default ProductSlider
