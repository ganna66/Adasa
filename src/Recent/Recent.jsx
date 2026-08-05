import React from "react";
import "../Recent/Recent.css";
import RecentCards from "../Recent/RecentCards";
import Subscribe from "../Subscribe/Subscribe";
function Recent({ data }) {
  console.log("el akhera", data);

  return (
    <>
      <div className="container-fluid px-5 py-5 bg-black">
        <div className="text-secondary fs-6 mb-3 mt-5 welcome px-4 py-2 rounded-5 ">
          <i className="fa-solid fa-circle dot ms-2 fa-2xs fa-beat-fade" />
          <span className="text-warning fs-5 fw-light">مميز</span>
        </div>
        <h2 className="text-white h2-font fw-bold mb-4">أحدث المقالات </h2>
        <div className="d-flex justify-content-between align-items-center mb-5">
          <span className="text-secondary fs-5 fw-light">
            محتوى جديد طازج من المطبعة{" "}
          </span>
          <button className="all-articale fw-bold">
            <span className="ms-2">عرض جميع المقالات</span>
            <i className="fa-solid fa-arrow-left" />
          </button>
        </div>
        <div className="row">
          {data?.map((e) => (
            <RecentCards array={e} />
          ))}
        </div>
      </div>
      <Subscribe data={data} />
    </>
  );
}

export default Recent;
