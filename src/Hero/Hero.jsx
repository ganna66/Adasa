import "../Hero/Hero.css";
import "../Navbar/Navbar.css";
import React from "react";
import Articale from "./../articale/Articale";

function Hero() {
  return (
    <>
      <div
        id="header"
        className="header text-center  d-flex flex-column justify-content-center align-items-center"
      >
        <div className="text-secondary fs-6 mb-3 welcome px-4 py-2 rounded-5 ">
          <i className="fa-solid fa-circle dot ms-2 fa-2xs fa-beat-fade" />
          <span>مرحباً بك في عدسة</span>
        </div>

        <h1 className="header-font-size">
          اكتشف <span className="text-warning">فن</span>
        </h1>
        <h1 className="header-font-size">التصوير الفوتوغرافي</h1>
        <p className="text-secondary fs-4 mt-4">
          انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
        </p>
        <div className="d-flex gap-3 mt-5 justify-content-center align-items-center">
          <div className="explore d-flex align-items-center justify-content-center gap-2 basic-btn py-3 px-4 rounded-5 fw-medium ">
            استكشف المقالات
            <i className="fa-solid fa-arrow-left" />
          </div>
          <div className="more transparent-btn for-border py-3 px-4 rounded-5 fw-medium d-flex align-items-center justify-content-center gap-2">
            <i className="fa-solid fa-circle-info" />
            اعرف المزيد
          </div>
        </div>
        <div className="row mb-5">
          <div className="col-3  ">
            <div className="inner for-border box-card rounded-4  d-flex  justify-content-center align-items-center flex-column ">
              <div>
                <i className="fa-solid dark-orange fa-newspaper fa-xl mb-3" />
              </div>
              <h2 className="m-0 p-0 fs-4 text-warning">+50</h2>
              <span className="text-secondary">مقالة</span>
            </div>
          </div>
          <div className="col-3  ">
            <div className="inner for-border box-card rounded-4  d-flex  justify-content-center align-items-center flex-column ">
              <div>
                <i className="fa-solid dark-orange fa-users fa-xl mb-3" />
              </div>
              <h2 className="m-0 p-0 fs-4 text-warning">+10ألف</h2>
              <span className="text-secondary">قارئ</span>
            </div>
          </div>
          <div className="col-3  ">
            <div className="inner for-border box-card rounded-4 d-flex  justify-content-center align-items-center flex-column ">
              <div>
                <i className="fa-solid dark-orange fa-folder-open fa-xl mb-3" />
              </div>
              <h2 className="m-0 p-0 fs-4 text-warning">4</h2>
              <span className="text-secondary">تصنيفات</span>
            </div>
          </div>
          <div className="col-3  ">
            <div className="inner for-border box-card rounded-4  d-flex  justify-content-center align-items-center flex-column ">
              <div>
                <i className="fa-solid dark-orange fa-pen-nib fa-xl mb-3" />
              </div>
              <h2 className="m-0 p-0 fs-4 text-warning">6</h2>
              <span className="text-secondary">كاتب</span>
            </div>
          </div>
        </div>
      </div>
      <Articale />
    </>
  );
}

export default Hero;
