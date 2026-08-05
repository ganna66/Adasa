import React from "react";
import "../Subscribe/Subscribe.css";

function Subscribe({ data }) {
  console.log("subscribe ", data);

  return (
    <>
      <div id="subscribe">
        <div className="container p-5">
          <div className="sub-div w-75 mx-auto d-flex gap-2 flex-column justify-content-center align-items-center p-5 rounded-4">
            <div className="email-icon p-3 rounded-3 mb-2">
              <i
                className="fa-regular fa-envelope fa-xl"
                style={{ color: "white" }}
              />
            </div>
            <h4 className="h2 text-white text-center">
              اشترك في{" "}
              <span className="text-warning-sub ">نشرتنا الإخبارية</span>
            </h4>
            <p className="text-secondary fs-6 fw-medium mb-2  text-center">
              احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك
              الإلكتروني
            </p>
            <div className="row w-100 mt-2 g-2">
              <div className="col-12 col-lg-9">
                <input
                  placeholder="ادخل بريدك الالكتروني"
                  type="email"
                  className=" w-100 rounded-3 border-0 bg-dark py-3 px-2 text-white"
                />
              </div>
              <div className="col-12 col-lg-3">
                <div class="sub-button p-3 rounded-3 d-flex align-items-center justify-content-center">
                  <a href="" className="fw-medium ">
                    اشترك الان
                  </a>
                </div>
              </div>
            </div>
            <div className="bottom-span w-100 d-flex align-items-center  flex-lg-row justify-content-center gap-0 gap-lg-2 text-secondary flex-column">
              <div className="images p-2 d-flex">
                {data?.map((e) => (
                  <img
                    key={e.id}
                    src={e.author.avatar}
                    alt="eg-avatar"
                    className="rounded-circle "
                  />
                ))}
              </div>
              <span>
                انضم لـ <span className="fw-medium text-white">+10,000</span>
                مصور
              </span>
              <span>.</span>
              <span>بدون إزعاج</span>
              <span>.</span>
              <span>إلغاء الاشتراك في أي وقت</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Subscribe;
