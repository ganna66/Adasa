import React from "react";
import "../contact/Contact.css";

function Contact() {
  return (
    <>
      <section className="contact-cta py-5">
        <div className="container">
          <div className="cta-box text-center">
            <h2 className="fw-bold mb-4">لديك أسئلة؟ دعنا نتحدث!</h2>

            <p className="cta-text mx-auto mb-5">
              نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة،
              أو تريد فقط إلقاء التحية، لا تتردد في التواصل.
            </p>

            <div className="d-flex justify-content-center flex-wrap gap-3">
              <div className="btn btn-dark px-5 py-3 fw-semibold d-flex align-items-center gap-2">
                <i className="fa-solid fa-envelope"></i>
                <a href="#contact">تواصل معنا</a>
              </div>

              <a
                href="#articles"
                className="btn btn-outline-light px-5 py-3 fw-semibold"
              >
                تصفح المقالات
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
