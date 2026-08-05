import React, { useEffect, useState } from "react";
import "../authors/Author.css";
import Contact from "../contact/Contact";
import axios from "axios";
import Authorscard from "./Authorscard";

function Authors() {
  const [authorsData, setAuthorsData] = useState(null);

  async function getAuthorsData() {
    const {
      data: {
        record: { posts },
      },
    } = await axios.get("https://api.jsonbin.io/v3/b/6a665788f5f4af5e29c47582");
    console.log("data from authoresss", posts);
    setAuthorsData(posts);
  }
  useEffect(function () {
    getAuthorsData();
  }, []);
  return (
    <>
      <div id="authors">
        <div className="container-fluid">
          <div className="d-flex flex-column align-items-center justify-content-center">
            <div className="text-secondary fs-6 mb-3 welcome py-1 px-3 rounded-5 ">
              <i className="fa-solid fa-circle dot ms-2 fa-2xs fa-beat-fade" />
              <span className="text-warning fw-light"> فريقنا</span>
            </div>
            <h4 className="text-white h2 fw-bold">تعرف على كتابنا</h4>
            <span className="text-secondary">
              فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع
              المجتمع.
            </span>
          </div>
          <section className="team-section py-5">
            <div className="container">
              <div className="row g-4">
                {authorsData?.map((item) => (
                  <Authorscard key={item.id} data={item} />
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
      <Contact />
    </>
  );
}

export default Authors;
