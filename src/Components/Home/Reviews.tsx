import React, { useEffect } from 'react'
import { ListVM } from '../../MyLib/Structure/ViewModels/Abstracts/ListVM'
import { review } from '../../Structure/Models/review'
import { ReviewClient } from '../../Structure/Api/Clients/ReviewClient'
import { useVM } from '../../MyLib/Structure/Utilities/ViewModelStructure'

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Container } from 'react-bootstrap'

const Reviews = () => {
    const control = useVM<ReviewsVM>(new ReviewsVM())
    useEffect(()=>{
        control.initiate()
    },[])
    return (
        <Container>
          {
            control.Data?.length > 0?(
              <h4 className=' fw-bold py-4'>اراء العملاء</h4>
            ):null
          }
        
        {
            control.Show(
                <div className='' style={{ maxWidth: "80vw", margin: "0 auto" ,overflow:'visible',  boxShadow: '0px 0px 0px rgba(150, 150, 150)'}}>
  <Swiper
    modules={[Navigation, Pagination, Autoplay]}
    spaceBetween={20}
    slidesPerView={1}
    navigation
    pagination={{ clickable: true }}
    autoplay={{ delay: 3000, disableOnInteraction: false }}
    loop
    breakpoints={{
      640: { slidesPerView: 1 }, 
      768: { slidesPerView: 2 }, 
      1024: { slidesPerView: 3 }, 
    }}
    className=' p-2'
  >
    {control.Data.map((item, index) => (
      <SwiperSlide className='rounded-3 overflow-hidden' style={{   boxShadow: '0px 0px 5px 0.2px rgba(100, 100, 100,0.5)' }} key={index}>

        <img
          src={item.review_img}
          alt={`Slide ${index}`}
          className="slider-image"
        />

      </SwiperSlide>
    ))}
  </Swiper>
</div>
    )
}</Container>)
}

export default Reviews


class ReviewsVM extends ListVM<review>{
    constructor(){
        super(ReviewClient , true)
    }
}