import axios from "axios";

function RecentCards({
  array: { title, readTime, date, excerpt, author, image },
}) {
  console.log([title, readTime, date, excerpt, author], "this is recent card");
  return (
    <>
      <div className="col-md-12 col-lg-4 mb-4">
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

export default RecentCards;
