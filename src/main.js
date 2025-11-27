import './styles/style.scss'

import { Swiper } from 'swiper';
import { Navigation } from 'swiper/modules';

import 'swiper/css';

Swiper.use([Navigation]);

const swiper = new Swiper('.templates__swiper', {
  slidesPerView: 'auto',
  spaceBetween: 15,
  navigation: {
    prevEl: '.arrow-prev',
    nextEl: '.arrow-next',
  },
})
