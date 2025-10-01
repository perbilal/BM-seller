import React, { useRef, useState } from 'react'
import InnerImageZoom from 'react-inner-image-zoom';
import 'react-inner-image-zoom/lib/styles.min.css';
import { Swiper, SwiperSlide } from 'swiper/react';           
import 'swiper/css';
import 'swiper/css/navigation';
import {  Navigation } from 'swiper/modules';    

export const ProductZoom = () => {

  const[slideIndex,setSlideIndex]=useState(0);
  const zoomSliderBig=useRef();
  const zoomSliderSmall=useRef();

  const goto=(index)=>{
    setSlideIndex(index);
    zoomSliderSmall.current.swiper.slideTo(index);
    zoomSliderBig.current.swiper.slideTo(index);
  }
   return (
         <>
          <div className='flex gap-3 !mt-8'>
         <div className='slider w-[15%] '>
         <Swiper
         ref={zoomSliderSmall}
         direction={'vertical'}
        slidesPerView={5}
        spaceBetween={0} 
        modules={[Navigation ]}
        navigation={true}
        className="ZoomProductSliderThumbs h-[500px] overflow-hidden"
      >
        <SwiperSlide>
        <div className={`item  rounded-md overflow-hidden cursor-pointer group
          ${slideIndex===0 ?'opacity-100' :'opacity-30'}`} 
          onClick={()=>goto(0)}>
            <img src="https://serviceapi.spicezgold.com/download/1742462552741_siril-georgette-pink-color-saree-with-blouse-piece-product-images-rvrk9p11sk-3-202308161432.webp"
            className='w-full transition-all group-hover:scale-105'
             alt="back img"  />
          </div>
          </SwiperSlide>

          <SwiperSlide>
          <div className={`item  rounded-md overflow-hidden cursor-pointer group
          ${slideIndex===1 ?'opacity-100' :'opacity-30'}`} 
          onClick={()=>goto(1)}>
            <img src="https://serviceapi.spicezgold.com/download/1742462552743_siril-georgette-pink-color-saree-with-blouse-piece-product-images-rvrk9p11sk-2-202308161432.webp" 
             className='w-full transition-all group-hover:scale-105'
             alt="back img" />
          </div>
          </SwiperSlide>

          <SwiperSlide>
          <div className={`item  rounded-md overflow-hidden cursor-pointer group
          ${slideIndex===2 ?'opacity-100' :'opacity-30'}`} 
          onClick={()=>goto(2)}>
            <img src="https://serviceapi.spicezgold.com/download/1742462552744_siril-georgette-pink-color-saree-with-blouse-piece-product-images-rvrk9p11sk-1-202308161432.webp"
             className='w-full transition-all group-hover:scale-105'
              alt="back img" />
          </div>
          </SwiperSlide>

          <SwiperSlide>
          <div className={`item  rounded-md overflow-hidden cursor-pointer group
          ${slideIndex===3 ?'opacity-100' :'opacity-30'}`} 
          onClick={()=>goto(3)}>
            <img src="https://serviceapi.spicezgold.com/download/1742462552739_siril-georgette-pink-color-saree-with-blouse-piece-product-images-rvrk9p11sk-0-202308161432.webp" 
             className='w-full transition-all group-hover:scale-105'
             alt="back img" />
          </div>
          </SwiperSlide>
            

          <SwiperSlide>
          <div className={`item  rounded-md overflow-hidden cursor-pointer group
          ${slideIndex===4 ?'opacity-100' :'opacity-30'}`} 
          onClick={()=>goto(4)}>
            <img src="https://serviceapi.spicezgold.com/download/1742462383495_siril-georgette-brown-color-saree-with-blouse-piece-product-images-rvegeptjtj-0-202308161431.webp" 
             className='w-full transition-all group-hover:scale-105'
             alt="back img" />
          </div>
          </SwiperSlide>

          <SwiperSlide>
          <div className={`item  rounded-md overflow-hidden cursor-pointer group
          ${slideIndex===5 ?'opacity-100' :'opacity-30'}`} 
          onClick={()=>goto(5)}>
            <img src="https://serviceapi.spicezgold.com/download/1742462383493_siril-georgette-brown-color-saree-with-blouse-piece-product-images-rvegeptjtj-1-202308161431.jpg" 
             className='w-full transition-all group-hover:scale-105'
             alt="back img" />
          </div>
          </SwiperSlide>
          </Swiper>
         </div>
       
      <div className='ZoomContainer w-[85%] h-[500px] overflow-hidden'>
      <Swiper
       ref={zoomSliderBig}
        slidesPerView={1}
        spaceBetween={0} 
        navigation={false}
 
      >
        <SwiperSlide>
      <InnerImageZoom 
         zoomType="hover" 
         zoomScale={1}
         src={
          "https://serviceapi.spicezgold.com/download/1742462552741_siril-georgette-pink-color-saree-with-blouse-piece-product-images-rvrk9p11sk-3-202308161432.webp"
          }
          />
          </SwiperSlide>

          <SwiperSlide>
      <InnerImageZoom 
         zoomType="hover" 
         zoomScale={1}
         src={
          "https://serviceapi.spicezgold.com/download/1742462552743_siril-georgette-pink-color-saree-with-blouse-piece-product-images-rvrk9p11sk-2-202308161432.webp"
          }
          />
          </SwiperSlide>

          <SwiperSlide>
      <InnerImageZoom 
         zoomType="hover" 
         zoomScale={1}
         src={
          "https://serviceapi.spicezgold.com/download/1742462552744_siril-georgette-pink-color-saree-with-blouse-piece-product-images-rvrk9p11sk-1-202308161432.webp"
          }
          />
          </SwiperSlide>

          <SwiperSlide>
      <InnerImageZoom 
         zoomType="hover" 
         zoomScale={1}
         src={
          "https://serviceapi.spicezgold.com/download/1742462552739_siril-georgette-pink-color-saree-with-blouse-piece-product-images-rvrk9p11sk-0-202308161432.webp"
          }
          />
          </SwiperSlide>

     <SwiperSlide>
      <InnerImageZoom 
         zoomType="hover" 
         zoomScale={1}
         src={
          "https://serviceapi.spicezgold.com/download/1742462383495_siril-georgette-brown-color-saree-with-blouse-piece-product-images-rvegeptjtj-0-202308161431.webp"
          }
          />
          </SwiperSlide>

          <SwiperSlide>
      <InnerImageZoom 
         zoomType="hover" 
         zoomScale={1}
         src={
          "https://serviceapi.spicezgold.com/download/1742462383493_siril-georgette-brown-color-saree-with-blouse-piece-product-images-rvegeptjtj-1-202308161431.jpg"
          }
          />
          </SwiperSlide>
          </Swiper>
         </div>
      
      </div>
          </>
  );
};

export default ProductZoom