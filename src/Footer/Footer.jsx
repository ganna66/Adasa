import React from "react";
import "../Footer/Footer.css";

function Footer() {
  return (
    <>
      <footer className="footer py-5">
        <div className="container">
          <div className="row gy-5">
            <div className="col-lg-3">
              <div className="d-flex align-items-center mb-3">
                <div className="logo-icon">ع</div>
                <h3 className="text-white fw-bold me-3 mb-0">عدسة</h3>
              </div>

              <p className="text-secondary ">
                مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك خبرات المحترفين
                ونصائح عملية لتطوير مهاراتكم.
              </p>

              <div className="d-flex gap-2 mt-4">
                <a href="#" className="social-icon">
                  <i className="fa-brands fa-youtube"></i>
                </a>

                <a href="#" className="social-icon">
                  <i className="fa-brands fa-linkedin-in"></i>
                </a>

                <a href="#" className="social-icon">
                  <i className="fa-brands fa-github"></i>
                </a>

                <a href="#" className="social-icon">
                  <i className="fa-brands fa-x-twitter"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-3">
              <h5 className="footer-title">استكشف</h5>

              <ul className="list-unstyled mt-4">
                <li>
                  <a href="#">الرئيسية</a>
                </li>
                <li>
                  <a href="#">المدونة</a>
                </li>
                <li>
                  <a href="#">من نحن</a>
                </li>
              </ul>
            </div>

            <div className="col-lg-3">
              <h5 className="footer-title">التصنيفات</h5>

              <ul className="list-unstyled mt-4">
                <li>
                  <a href="#">إضاءة</a>
                </li>
                <li>
                  <a href="#">بورتريه</a>
                </li>
                <li>
                  <a href="#">مناظر طبيعية</a>
                </li>
                <li>
                  <a href="#">تقنيات</a>
                </li>
              </ul>
            </div>

            <div className="col-lg-3">
              <h5 className="footer-title">ابقى على اطلاع</h5>

              <p className="text-secondary mt-4">
                اشترك للحصول على أحدث المقالات والتحديثات.
              </p>

              <input
                type="email"
                className="form-control mb-3"
                placeholder="أدخل بريدك الإلكتروني"
              />

              <button className="eshtarek w-100 rounded-pill py-2 fw-bold">
                اشترك
              </button>
            </div>
          </div>

          <hr className="border-secondary my-5" />

          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="text-secondary">
              © 2026 عدسة. صنع بكل ❤️ جميع الحقوق محفوظة.
            </div>

            <div className="d-flex gap-4">
              <a href="#" className="text-secondary text-decoration-none">
                سياسة الخصوصية
              </a>

              <a href="#" className="text-secondary text-decoration-none">
                شروط الخدمة
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
