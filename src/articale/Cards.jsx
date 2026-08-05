import React from "react";

function Cards({ data }) {
  const { title, author, category, date, excerpt, image, readTime } = data;
  console.log("data", data);
  console.log("title", title);

  return (
    <>
      <div className="card  mb-4 overflow-hidden">
        <div className="row mt-0">
          <div className="col-md-6 position-relative">
            <img
              src={image}
              className="rounded-start w-100 h-100 object-fit-cover"
              alt="Photo sample"
            />
            <div className="momayaz d-flex align-items-center justify-content-center">
              <i className="fa-solid fa-star fa-2xs"></i>
              <span className=" fs-6">مميز</span>
            </div>
          </div>
          <div className="col-md-6 pb-3 pt-4">
            <div className="card-body p-0 d-flex flex-column ps-3">
              <div className="d-flex mb-4">
                <span className="text-Warning special-span rounded-5 ms-3 px-2 fs-6  ">
                  {category}
                </span>
                <div className="d-flex gap-1 align-items-center text-secondary">
                  <i className="fa-regular fa-clock " />
                  <span className="ms-4 ">{readTime}</span>
                </div>
              </div>
              <h5 className="card-title fs-3">{title}</h5>
              <p className="card-text text-secondary ">{excerpt}</p>
              <div className="d-flex justify-content-between mt-3 mb-3 align-items-end">
                <div className="d-flex justify-content-center align-items-center gap-2">
                  <img
                    src={author.avatar}
                    alt="Avatar"
                    className="rounded-circle w-25"
                  />
                  <div className="caption-img">
                    <p className="p-0 m-0 text-white">{author.name}</p>
                    <span className="text-secondary">{date}</span>
                  </div>
                </div>
                <div className="dark-orange">
                  <span className="fw-bold ms-2 read-art">اقرأ المقال</span>
                  <i className="fa-solid fa-angle-left" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cards;
