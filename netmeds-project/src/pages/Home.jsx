import React from "react";
import "../styles/home.css";   // styling

import TopInfo from "../components/TopInfo";
import BannerCarousel from "../components/BannerCarousel";
import PopularProducts from "../components/PopularProducts";
import Essentials from "../components/Essentials";
import Categories from "../components/Categories";
import Membership from "../components/Membership";

const Home = () => {
  return (
    <>
      {/* ================= Prescription Upload Section ================= */}
      <section className="container my-4 p-4 rounded shadow-sm"
        style={{background:"#e8f6ff", borderLeft:"5px solid #0d6efd"}}
      >
        <div className="row align-items-center">
          <div className="col-md-8">
            <h4 className="fw-bold text-primary">Upload Your Prescription</h4>
            <p className="mb-2">Upload a valid prescription to order prescribed medicines easily.</p>

            <ul className="mb-3">
              <li>Our pharmacist will verify your prescription</li>
              <li>You will get a call for confirmation</li>
              <li>Fast delivery guaranteed</li>
            </ul>

            <form>
              <input type="file" className="form-control mb-2" accept="image/*,.pdf" />
              <button type="submit" className="btn btn-primary px-4">Upload</button>
            </form>
          </div>

          <div className="col-md-4 text-center">
            <img 
              src="https://cdn-icons-png.flaticon.com/512/3209/3209265.png" 
              alt="prescription" 
              width="180" 
            />
          </div>
        </div>
      </section>
      {/* ================= END Prescription Section ================= */}

      {/* ================= Other Home Page Sections ================= */}
      <div className="home">
        <TopInfo />
        <BannerCarousel />
        <PopularProducts />
        <Essentials />
        <Categories />
        <Membership />
      </div>
    </>
  );
};

export default Home;
