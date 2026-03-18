import product1 from "../images/Group 10259.jpg";
import product2 from "../images/Group 10260.jpg";
import product3 from "../images/Group 10261.jpg";
import product4 from "../images/Group 10262.png";

function Shop() {
  return (
    <section className="shop-hero text-center">
      <div className="container">
        <h3 className="mb-3">GOOD4ME DEAL</h3>

        <p>
          Pick your beauty products today.
          <span style={{ color: "orange" }}> 50% OFF </span>
          on the most popular GOOD4ME.
        </p>

        <div className="row g-4">
          {[product1, product2, product3, product4].map((img, i) => (
            <div className="col-lg-3 col-md-6" key={i}>
              <div className="card product-card">
                <img src={img} className="card-img-top" alt="product" />

                <div className="card-body text-center">
                  <button className="btn btn-warning">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Shop;
