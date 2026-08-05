import React, { useEffect, useState } from "react";
import "../articale/Articale.css";
import Cards from "./Cards";
import axios from "axios";
import Explore from "./../Explore/Explore";
import Recent from "./../Recent/Recent";

function Articale() {
  const [myData, setData] = useState(null);
  async function getData() {
    const {
      data: { record },
    } = await axios.get("https://api.jsonbin.io/v3/b/6a665788f5f4af5e29c47582");
    console.log(record);
    setData(record);
  }

  useEffect(function () {
    getData();
  }, []);

  return (
    <>
      <div className="container-fluid px-5 py-5 bg-black">
        <div className="text-secondary fs-6 mb-3 mt-5 welcome px-4 py-2 rounded-5 ">
          <i className="fa-solid fa-circle dot ms-2 fa-2xs fa-beat-fade" />
          <span className="text-warning fs-5 fw-light">مميز</span>
        </div>
        <h2 className="text-white h2-font fw-bold mb-4">مقالات مختارة</h2>
        <div className="d-flex justify-content-between align-items-center mb-5">
          <span className="text-secondary fs-5 fw-light">
            محتوى منتقى لبدء رحلة تعلمك
          </span>
          <button className="all-btn">
            <span>عرض الكل</span>
            <i className="fa-solid fa-angle-left" />
          </button>
        </div>
        <div className="cards-collection px-5">
          {myData?.posts?.slice(0, 3).map((item) => (
            <Cards data={item} key={item.id} />
          ))}
        </div>
      </div>
      <Explore />
      <Recent data={myData?.posts?.slice(3, 6)} />
    </>
  );
}

export default Articale;
