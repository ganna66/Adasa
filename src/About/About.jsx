import React from "react";
import Policy from "./../policy/Policy";

function About() {
  return (
    <>
      <div
        id="header"
        className="header d-flex flex-column justify-content-center align-items-center"
      >
        <div className="text-secondary fs-6 mb-3 welcome px-4 py-2 rounded-5 ">
          <i className="fa-solid fa-circle dot ms-2 fa-2xs fa-beat-fade" />
          <span className="text-warning">من نحن</span>
        </div>

        <h1 className="header-font-size text-center">
          مهمتنا هي <span className="text-warning"> الإعلام والإلهام</span>
        </h1>
        <p className="text-secondary fs-5 mt-4 w-75 mx-auto text-center p-0 m-">
          مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
          ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة
          المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة
        </p>
        <div className="row w-75 mb-5 g-3">
          <div className="col-md-6  col-lg-3  ">
            <div className="inner  for-border box-card rounded-4  d-flex  justify-content-center align-items-center flex-column ">
              <div>
                <i className="fa-solid dark-orange fa-users fa-xl mb-3" />
              </div>
              <h2 className="m-0 p-0 fs-4 text-warning">+2مليون</h2>
              <span className="text-secondary">قارئ شهرياً</span>
            </div>
          </div>
          <div className="col-md-6  col-lg-3  ">
            <div className="inner for-border box-card rounded-4  d-flex  justify-content-center align-items-center flex-column ">
              <div>
                <i className="fa-solid dark-orange fa-newspaper fa-xl mb-3" />
              </div>
              <h2 className="m-0 p-0 fs-4 text-warning">+500</h2>
              <span className="text-secondary"> مقالة منشورة</span>
            </div>
          </div>
          <div className="col-md-6  col-lg-3  ">
            <div className="inner for-border box-card rounded-4  d-flex  justify-content-center align-items-center flex-column ">
              <div>
                <i className="fa-solid dark-orange fa-pen-nib fa-xl mb-3" />
              </div>
              <h2 className="m-0 p-0 fs-4 text-warning">+50</h2>
              <span className="text-secondary">كاتب خبير</span>
            </div>
          </div>
          <div className="col-md-6  col-lg-3  ">
            <div className="inner for-border box-card rounded-4 d-flex  justify-content-center align-items-center flex-column ">
              <div>
                <i className="fa-solid dark-orange fa-book-open fa-xl mb-3" />
              </div>
              <h2 className="m-0 p-0 fs-4 text-warning">+15</h2>
              <span className="text-secondary">تصنيف</span>
            </div>
          </div>
        </div>
      </div>
      <Policy />
    </>
  );
}

export default About;
