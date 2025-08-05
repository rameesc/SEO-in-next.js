
'use client'
import Image from "next/image"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { carousalItem } from ".";
import { useRef } from "react";
import { FaArrowLeft } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa";
export const CarousalContainer=()=>{

      const prevRef = useRef<HTMLButtonElement | null>(null);
     const nextRef = useRef<HTMLButtonElement | null>(null);

     
     

    return(
    <div className="w-full relative ">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        // spaceBetween={20}
        // slidesPerView={1}
        navigation={{
            prevEl:prevRef.current,
            nextEl:nextRef.current
        }}
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop={true}
       
      >
        {carousalItem.map((item)=>(

             <SwiperSlide key={item.id} className="w-full relative overLayer">
               <Image
                alt="img"
                src={item.img}
                width={1000}
                height={500}
                quality={100}
                className="w-full object-cover h-[500px] md:h-[800px]"
               />
                
                <div className=" absolute z-50 top-[20%] md:top-[30%]  p-2 md:p-0 items-center md:items-start  right-[0%] md:right-[20%] flex flex-col gap-5 md:text-end">
                    <h1 className="text-serif  text-white font-bold text-[30px] md:text-[50px]">{item.title}</h1>
                    <p className="text-white ">{item.des}</p>
                    <button className=" w-[150px] md:self-end bg-blue p-3 rounded-[2px] text-white tracking-wide">READ MORE</button>
                </div>
               </SwiperSlide>

        ))}

        <button 
         className="arrowBtn left-[10px] "
         ref={prevRef}>
            < FaArrowLeft/>
         </button>
        <button 
         className="arrowBtn right-[10px] "
         ref={nextRef}
         >
            <FaArrowRight/>
         </button>
       
       
      </Swiper>
    </div>
    )
}