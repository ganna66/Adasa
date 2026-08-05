import React from "react";
import "../policy/Policy.css";
import Authors from "./../authors/Authors";

function Policy() {
  return (
    <>
      <div id="policy">
        <div className="container-fluid px-5">
          <div className=" d-flex align-items-center justify-content-center flex-column mb-3">
            <h4 className="policy-h4 fw-medium text-white fs-1 position-relative">
              قيمنا
            </h4>
            <span className="text-secondary fw-medium fs-5">
              المبادئ التي توجه كل ما نقوم بإنشائه
            </span>
          </div>
          <div className="all-policy row g-2">
            <div className="col-12 col-md-6 col-lg-3">
              <div className="box p-4 rounded-4 d-flex flex-column justify-content-center align-items-center">
                <i
                  className="fa-solid fa-bullseye fa-2xl mb-2"
                  style={{ color: "rgb(255, 106, 0)" }}
                />

                <p className="m-0 p-0 fw-bold fs-5">الجودة أولاً</p>
                <span className="text-secondary">محتوى مدروس ومكتوب بخبرة</span>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-3">
              <div className="box p-4 rounded-4 d-flex flex-column justify-content-center align-items-center">
                <i
                  className="fa-solid fa-bolt fa-2xl mb-2"
                  style={{ color: "rgb(255, 106, 0)" }}
                />

                <p className="m-0 p-0 fw-bold fs-5">تركيز عملي</p>
                <span className="text-secondary">
                  أمثلة واقعية يمكنك تطبيقها اليوم
                </span>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-3">
              <div className="box p-4 rounded-4 d-flex flex-column justify-content-center align-items-center">
                <i
                  className="fa-solid fa-handshake fa-2xl mb-2"
                  style={{ color: "rgb(255, 106, 0)" }}
                />

                <p className="m-0 p-0 fw-bold fs-5">المجتمع</p>
                <span className="text-secondary">تعلم مع آلاف المصورين</span>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-3">
              <div className="box p-4 rounded-4 d-flex flex-column justify-content-center align-items-center">
                <i
                  className="fa-solid fa-arrows-rotate fa-2xl mb-2"
                  style={{ color: "rgb(255, 106, 0)" }}
                />

                <p className="m-0 p-0 fw-bold fs-5">دائماً محدث</p>
                <span className="text-secondary">
                  أحدث الاتجاهات وأفضل الممارسات
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Authors />
    </>
  );
}

export default Policy;
