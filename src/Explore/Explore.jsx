import React from "react";
import "../Explore/Explore.css";
function Explore() {
  return (
    <>
      <div id="explore">
        <div className="container">
          <div className=" d-flex align-items-center justify-content-center ">
            <div className="text-secondary fs-6 mb-3 welcome px-4 py-2 rounded-5 ">
              <i className="fa-solid fa-circle dot ms-2 fa-2xs fa-beat-fade" />
              <span className="text-warning fw-light"> التصنيفات </span>
            </div>
          </div>
          <div className="d-flex align-items-center justify-content-center mt-3 flex-column">
            <h2 className="  explore-h2 mb-3">استكشف حسب الموضوع</h2>
            <span className="text-secondary fs-5 fw-light">
              اعثر على محتوى مصمم حسب اهتماماتك
            </span>
          </div>
          <div className="row g-3">
            <div className="col-3 ">
              <div className="inner small-card rounded-4 gap-2 position-relative">
                <div className="icon rounded-3">
                  <i className="fa-solid fa-sun fa-lg "></i>
                </div>
                <p className="mb-0 text-white fs-5 mt-2">اضاءة</p>
                <span>3 مقالة</span>
                <div className="arrow">
                  <i className="fa-solid fa-circle-chevron-left fa-2xl " />
                </div>
              </div>
            </div>
            <div className="col-3 ">
              <div className="inner small-card rounded-4 gap-2 position-relative">
                <div className="icon rounded-3">
                  <i className="fa-solid fa-user fa-lg "></i>
                </div>
                <p className="mb-0 text-white fs-5 mt-2">بورتريه</p>
                <span>3 مقالة</span>
                <div className="arrow">
                  <i className="fa-solid fa-circle-chevron-left fa-2xl " />
                </div>
              </div>
            </div>
            <div className="col-3 ">
              <div className="inner small-card rounded-4 gap-2 position-relative">
                <div className="icon rounded-3">
                  <i className="fa-solid fa-mountain-sun fa-lg "></i>
                </div>
                <p className="mb-0 text-white fs-5 mt-2">مناظر طبيعية</p>
                <span>2 مقالة</span>
                <div className="arrow">
                  <i className="fa-solid fa-circle-chevron-left fa-2xl " />
                </div>
              </div>
            </div>
            <div className="col-3 ">
              <div className="inner small-card rounded-4 gap-2 position-relative">
                <div className="icon rounded-3">
                  <i className="fa-solid fa-sliders fa-lg "></i>
                </div>
                <p className="mb-0 text-white fs-5 mt-2">تقنيات</p>
                <span>5 مقالة</span>
                <div className="arrow">
                  <i className="fa-solid fa-circle-chevron-left fa-2xl " />
                </div>
              </div>
            </div>
            <div className="col-3 ">
              <div className="inner small-card rounded-4 gap-2 position-relative">
                <div className="icon rounded-3">
                  <i className="fa-solid fa-sun fa-lg "></i>
                </div>
                <p className="mb-0 text-white fs-5 mt-2">معدات</p>
                <span>3 مقالة</span>
                <div className="arrow">
                  <i className="fa-solid fa-circle-chevron-left fa-2xl " />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Explore;
