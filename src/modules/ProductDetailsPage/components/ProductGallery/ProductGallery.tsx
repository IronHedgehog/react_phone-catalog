import { useState } from 'react';
import type { Swiper as SwiperType } from 'swiper';
import { Thumbs } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/thumbs';

import s from './ ProductGallery.module.scss';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export const ProductGallery = ({
  images,
  productName,
}: ProductGalleryProps) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  return (
    <div className={s.gallery}>
      <Swiper
        className={s.mainSlider}
        modules={[Thumbs]}
        thumbs={{
          swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
        }}
        slidesPerView={1}
      >
        {images.map((image, index) => (
          <SwiperSlide key={image} className={s.mainSlide}>
            <img
              className={s.mainImage}
              src={`${import.meta.env.BASE_URL}${image}`}
              alt={`${productName} — view ${index + 1}`}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <Swiper
        className={s.thumbsSlider}
        modules={[Thumbs]}
        onSwiper={setThumbsSwiper}
        watchSlidesProgress
        slidesPerView={5}
        centerInsufficientSlides
        spaceBetween={8}
        breakpoints={{
          640: {
            direction: 'vertical',
          },
        }}
      >
        {images.map(image => (
          <SwiperSlide key={image} className={s.thumbSlide}>
            <img
              className={s.thumbImage}
              src={`${import.meta.env.BASE_URL}${image}`}
              alt=""
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
