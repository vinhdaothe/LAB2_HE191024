import React from 'react';
import { Carousel } from 'react-bootstrap';
import banner1 from '../lab2_datas/banner1.jpg';
import banner2 from '../lab2_datas/banner2.jpg';
import banner3 from '../lab2_datas/banner3.jpg';

function Banner() {
  return (
    <Carousel id="home" interval={3000}>
      <Carousel.Item>
        <img className="d-block w-100 banner-img" src={banner1} alt="Slide 1" />
        <Carousel.Caption className="banner-caption">
          <h3>DISCOVER YOUR MOVIE</h3>
          <p>Enjoy the latest movies and exciting cinema experiences.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img className="d-block w-100 banner-img" src={banner2} alt="Slide 2" />
        <Carousel.Caption className="banner-caption">
          <h3>SPECIAL MOVIE TICKET</h3>
          <p>Get special offers when booking your favorite movie tickets.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img className="d-block w-100 banner-img" src={banner3} alt="Slide 3" />
        <Carousel.Caption className="banner-caption">
          <h3>BOOK YOUR TICKETS NOW</h3>
          <p>Choose your favorite movie and book your tickets today.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Banner;
