import React, { useEffect, useState } from "react";
import "../Blogcards/Blogcards.css";
import Modwana from "../Modwana/Modwana";
import axios from "axios";

function Blogcards() {
  const [theData, setTheData] = useState(null);

  async function getAllData() {
    const {
      data: {
        record: { posts },
      },
    } = await axios.get("https://api.jsonbin.io/v3/b/6a665788f5f4af5e29c47582");
    console.log("data from modwana", posts);
    setTheData(posts);
  }
  useEffect(function () {
    getAllData();
  }, []);

  return (
    <>
      {/* search filtertion */}
      <div className="container-fluid bg-black pt-4 px-5">
        <div className="d-flex justify-content-between align-items-center">
          <span className="text-white">
            عرض <span className="fw-bold">{theData?.length}</span> مقالات
          </span>
        </div>

        {/* اا */}
        <div id="carouselExampleIndicators" className="carousel slide">
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to={4}
              aria-label="Slide 4"
            >
              5
            </button>
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to={3}
              aria-label="Slide 3"
            >
              4
            </button>
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to={2}
              aria-current="true"
              aria-label="Slide 2"
            >
              3
            </button>
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to={1}
              aria-label="Slide 1"
            >
              2
            </button>
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              className="active"
              data-bs-slide-to={0}
              aria-label="Slide 0"
            >
              1
            </button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <div className="row">
                {theData?.slice(0, 6)?.map((item, index) => (
                  <Modwana key={item.id} theData={item} />
                ))}
              </div>
            </div>
            <div className="carousel-item">
              <div className="row">
                {" "}
                {theData?.slice(6, 12)?.map((item, index) => (
                  <Modwana key={item.id} theData={item} />
                ))}
              </div>
            </div>
            <div className="carousel-item">
              <div className="row">
                {theData?.slice(12, 18)?.map((item, index) => (
                  <Modwana key={item.id} theData={item} />
                ))}
              </div>
            </div>
            <div className="carousel-item">
              <div className="row">
                {theData?.slice(18, 24)?.map((item, index) => (
                  <Modwana key={item.id} theData={item} />
                ))}
              </div>
            </div>
            <div className="carousel-item ">
              <div className="row">
                {theData?.slice(24, 28)?.map((item, index) => (
                  <Modwana key={item.id} theData={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Blogcards;
