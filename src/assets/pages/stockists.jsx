import hero from "../images/bipbip.png";

function Stockists() {
  return (
    <div className="container hero-section">
      <div className="row align-items-center g-5">
        {/* LEFT SECTION */}
        <div className="col-lg-6">
          <div className="hero-left">
            <h2>
              Take Control <br />
              of your health
            </h2>

            <p className="mt-3">
              The Good4Me has been formulated based on scientific & traditional
              evidence
            </p>

            <p>
              Our vitamins are here and ready to boost your mood, immunity and
              overall well-being
            </p>

            <p>Made in New Zealand from local and imported ingredients.</p>

            <button className="btn-outline-custom">Browse our range</button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="col-lg-6">
          <div className="hero-right">
            <img
              src={hero}
              alt="Vibrant supplement bottles"
              className="img-fluid"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stockists;
