import heroImage from "../images/good4medruggy.jpg";

function Home() {
  return (
    <section className="hero-section">
      <div className="container-fluid px-4">
        <div className="hero-content">
          <div className="hero-text">
            <p>Good4Me</p>

            <h2>
              MULTI-VITAMIN <br />
              (3 MONTH SUPPLY)
            </h2>

            <p>
              Good4Me Apple Cider Vinegar gummies are the newest addition to
              your morning health and well-being regiume
            </p>

            <button className="btn shop-btn">SHOP NOW</button>
          </div>

          <div className="hero-image">
            <img src={heroImage} alt="product" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
