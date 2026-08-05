import React from "react";

function Authorscard({ data }) {
  const { author } = data;
  console.log(author);
  return (
    <>
      <div className="col-lg-4 col-md-6">
        <div className="team-card text-center">
          <div className="image-wrapper mx-auto">
            <img src={author.avatar} alt={author.name} className="team-image" />

            <span className="verified">
              <i className="bi bi-check"></i>
            </span>
          </div>

          <h4>{author.name}</h4>

          <p>{author.role}</p>

          <div className="social-icons">
            <a href="#">
              <i
                className="fa-brands fa-linkedin fa-lg"
                style={{ color: "rgb(237, 234, 232)" }}
              />
            </a>

            <a href="#">
              <i
                className="fa-brands fa-github fa-lg"
                style={{ color: "rgb(237, 234, 232)" }}
              />
            </a>

            <a href="#">
              <i
                className="fa-brands fa-x-twitter fa-lg"
                style={{ color: "rgb(237, 234, 232)" }}
              />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Authorscard;
