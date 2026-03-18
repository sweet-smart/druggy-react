import heroText from "../images/bump.png";
import imgOne from "../images/FYT-Water-Hero_silhouette_fh_02-1-1260x852 1.png";
import imgTwo from "../images/LOGO.png";
import imgThree from "../images/bipbip.png";

function Wholesale() {
  return (
    <section className="hero text-center">
      <div className="container">
        <h2 className="hero-title">MULTI-VITAMIN (3 MONTH SUPPLY)</h2>

        <img
          src={heroText}
          alt="Hero Description"
          style={{
            width: "701px",
            height: "59px",
            objectFit: "cover",
            display: "block",
            margin: "0 auto 30px",
          }}
        />

        <button className="btn btn-outline-orange">SHOP NOW</button>

        {/* Images Section */}
        <div className="hero-images">
          <img src={imgOne} className="img-one" alt="water product" />

          <img src={imgTwo} className="img-two" alt="good4me logo" />

          <img src={imgThree} className="img-three" alt="process" />
        </div>
      </div>
    </section>
  );
}

export default Wholesale;
