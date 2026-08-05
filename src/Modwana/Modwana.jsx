import React from "react";
import "../Modwana/Modwana.css";

function Modwana({ theData }) {
  console.log("ely ha7oto fee el cart", theData);
  const { author, readTime, date, content, category, image, title, excerpt } =
    theData;
  // console.log("my data", posts);
  return (
    <>
      <div className="col-6 col-md-4 mb-4">
        <div className="card ">
          <div className="overflow-hidden top-img-div position-relative">
            <img src={image} className="card-img-top" alt="card-img-top" />
            <div className="overlay"></div>
          </div>
          <div className="card-body">
            <div>
              <div className="time mb-2 text-secondary">
                <i className="fa-solid fa-clock"></i>
                <span>{readTime} </span>
                <span> . </span>
                <span>{date} </span>
              </div>
            </div>
            <h5 className="card-title"> {title}</h5>
            <span className="card-text text-secondary">{excerpt}</span>
          </div>
          <div className="card-footer p-3 d-flex justify-content-between align-items-center">
            <div className="profile d-flex gap-2">
              <div className="img">
                <img
                  src={author.avatar}
                  alt="author pic"
                  className=" d-block w-100 rounded-circle "
                />
              </div>
              <div className="name">
                <p className="m-0 text-white">{author.name}</p>
                <span className="text-secondary">{author.role}</span>
              </div>
            </div>
            <div className="navigation">
              <i className="fa-solid fa-circle-chevron-left fa-xl"></i>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Modwana;
