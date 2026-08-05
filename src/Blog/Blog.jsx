import React from "react";
import "../Blog/Blog.css";
import Blogcards from "./../Blogcards/Blogcards";

function Blog() {
  return (
    <>
      <div
        id="header"
        className="header d-flex flex-column justify-content-center align-items-center"
      >
        <div className="text-secondary fs-6 mb-3 welcome px-4 py-2 rounded-5 ">
          <i className="fa-solid fa-circle dot ms-2 fa-2xs fa-beat" />
          <i className="fa-solid fa-file dot ms-2 " />
          <span>مدوتنا</span>
        </div>

        <h1 className="header-font-size-blog">
          استكشف <span className="text-warning">مقالاتنا</span>
        </h1>
        <p className="text-secondary fs-5 mt-2 mb-5">
          اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
        </p>
      </div>
      <Blogcards />
    </>
  );
}

export default Blog;
