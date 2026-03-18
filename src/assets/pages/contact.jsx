import React from "react";
import Slider from "react-slick";

// ✅ REQUIRED FOR SLICK
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Images (UNCHANGED)
import product1 from "../images/Group101.png";
import product2 from "../images/Group102.png";
import product3 from "../images/Group103.png";
import product4 from "../images/Group 104.png";
import news1 from "../images/Group p10478.png";
import news2 from "../images/Group p10479.png";
import bannerImg from "../images/Group 10531.png";
import brandImg from "../images/Group 10449.png";
import footerImg from "../images/Group 10453.png";
import footerSideImg from "../images/Group 10448.png";

const carouselImages = [
  { src: product1, alt: "Product 101" },
  { src: product2, alt: "Product 102" },
  { src: product3, alt: "Product 103" },
  { src: product4, alt: "Product 104" },
];

const newsItems = [
  { img: news1, title: "Health Benefits", desc: "Lorem ipsum dolor sit amet." },
  {
    img: news2,
    title: "Healthy Lifestyle",
    desc: "Lorem ipsum dolor sit amet.",
  },
  { img: news1, title: "Nutrition Guide", desc: "Lorem ipsum dolor sit amet." },
];

function Contact() {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div>
      {/* Background */}
      <div className="bg-image"></div>

      {/* HERO SECTION */}
      <section className="hero container">
        <div className="hero-content">
          <h3>CLIENTS LOVED PRODUCTS</h3>
          <h2>REAL RESULTS</h2>

          <div className="stars">
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
          </div>
        </div>

        {/* ✅ FIXED SLICK SLIDER */}
        <Slider {...sliderSettings} className="custom-slider">
          {carouselImages.map((item, index) => (
            <div key={index}>
              <img src={item.src} alt={item.alt} className="slider-img" />
            </div>
          ))}
        </Slider>
      </section>

      {/* Latest News */}
      <section className="news container">
        <h3>Latest News</h3>
        <p>Check out the latest updates and health tips.</p>

        <div className="row g-4">
          {newsItems.map((news, idx) => (
            <div key={idx} className="col-md-4">
              <div className="card news-card">
                <img src={news.img} alt={news.title} />
                <div className="card-body">
                  <h5>{news.title}</h5>
                  <p>{news.desc}</p>
                  <a href="#" className="read-more">
                    Read More <span>➜</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Banner */}
      <section className="banner container">
        <img src={bannerImg} alt="Banner" />
      </section>

      {/* ✅ FIXED SUBSCRIBE SECTION */}
      <section className="subscribe container">
        <div className="row align-items-center text-center text-md-start">
          <div className="col-md-4">
            <img src={brandImg} className="brand-img" alt="Brand" />
          </div>

          <div className="col-md-4">
            <h4>Keep In Touch</h4>
            <p>
              Subscribe to receive new product updates, be the first to know
              about sales, and more.
            </p>

            <div className="subscribe-box">
              <input type="email" placeholder="Enter email address" />
              <button>Subscribe</button>
            </div>
          </div>

          <div className="col-md-4">
            <img src={footerSideImg} className="footer-img" alt="Footer Side" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <img src={footerImg} alt="Footer" />
      </footer>
    </div>
  );
}

export default Contact;
