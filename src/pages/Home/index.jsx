import React from "react";
import Homeslider from "../../components/Homeslider";
import HomeCatSlider from "../../components/HomeCatSlider";
import { TbTruckDelivery } from "react-icons/tb";
import AdsBannerSlider from"../../components/AdsBannerSlider";
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import ProductSlider from "../../components/ProductSlider";
import { Swiper, SwiperSlide } from 'swiper/react';           
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules'; 
import BlogItem from "../../components/BlogItem";

const Home =()=>{

  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
return(
  <>
  <Homeslider/>
  <HomeCatSlider/>


  <section className=" py-8 bg-white">
    <div className="container">
      <div className="flex items-center justify-between">
        <div className="leftSec">
          <h3  className="text-[20px] font-[500]">Popular product</h3>
          <p  className="text-[14px] font-[500]">dont miss the current sales until august</p>
        </div>

        <div className="RightSec w-[60%]">
        <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        aria-label="scrollable auto tabs example"
      >
        <Tab label="Fashion" />
        <Tab label="Electornics" />
        <Tab label="Foot wear" />
        <Tab label="Groceries" />
        <Tab label="Beauty" />
        <Tab label="Wellness " />
        <Tab label="Jewellery" />
      </Tabs>
        </div>
      </div>
    </div>
  </section>


<ProductSlider items={6}/>



  <section className="py-4 bg-white">
    <div className="container">
      <div className="freeShipping w-full py-2 p-4 border-2 border-[#ff5252] 
      flex items-center justify-between rounded-md !mb-6">
        <div className="col1 flex items-center gap-4">
        <TbTruckDelivery className="text-[50px]"/>
        <span className="text-[20px] font-[500] uppercase">Free Shipping</span>
        </div>


        <div className="col2 mb-0 font-[500] ">
          <p>free delivery on your first order  and over 2000rs</p>
        </div>
        <p className="font-bold text-[20px]">Only 2000*</p>
      </div>



      <AdsBannerSlider items={4}/>

    </div>
  </section>


<section className="py-5 bg-white pt-0 ">
  <div className="container ">
  <h3  className="text-[20px] font-[500]">Latest product</h3>
  <ProductSlider items={6}/>
  
  <AdsBannerSlider items={4}/>
  </div>
</section>

 
<section className="py-5 bg-white pt-0 ">
<div className="container ">
  <h3  className="text-[20px] font-[500]">Featured  product</h3>
  <ProductSlider items={6}/>
  
  <AdsBannerSlider items={4}/>
  </div>
</section>


<section className="py-5 bg-white pt-0 blogSection">
  <div className="container">
  <h3  className="text-[20px] font-[500] !mb-4">From The Blog</h3>
   <Swiper
         slidesPerView={3}
         spaceBetween={30} 
         modules={[Navigation ]}
         navigation={true}
         className="blogSlider"
       >
        <SwiperSlide>
         <BlogItem/>
        </SwiperSlide>

        <SwiperSlide>
         <BlogItem/>
        </SwiperSlide>

        <SwiperSlide>
         <BlogItem/>
        </SwiperSlide>

        <SwiperSlide>
         <BlogItem/>
        </SwiperSlide>

        <SwiperSlide>
         <BlogItem/>
        </SwiperSlide>
       </Swiper>
  </div>
</section>


  </>

  
)
}
export default Home;