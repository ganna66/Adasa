import React from "react";
import "../Navbar/Navbar.css";
import logo from "../assets/logo-GdqARQRt.png";
import { Link, NavLink } from "react-router";

function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg shadow dark text-secondary">
        <div className="container-fluid py-2 px-5">
          <button
            className="navbar-toggler text-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon text-white " />
          </button>
          <div
            className="collapse navbar-collapse  justify-content-between"
            id="navbarSupportedContent"
          >
            <div className="navbar-brand d-flex gap-2 mb-2 mb-md-0">
              <div className="navbar-img-style">
                <img src={logo} alt="logo" className="w-100" />
              </div>
              <div className="d-flex flex-column text-white">
                <h1 className="mb-0 fs-5">عدسة</h1>
                <span className="small-font text-warning">
                  عالم التصوير الفوتوغرافي
                </span>
              </div>
            </div>
            <div className="for-border bg-dark rounded-5 px-3 d-flex justify-content-between flex-md-row flex-column">
              <ul className="navbar-nav align-items-center justify-content-center p-2  mb-2 mb-lg-0 ">
                <li className="nav-item ">
                  <NavLink
                    className="nav-link fw-semibold  "
                    aria-current="page"
                    to="/home"
                  >
                    الرئيسية
                  </NavLink>
                </li>
                <li className="nav-item ">
                  <NavLink className="nav-link fw-semibold " to="/blog">
                    المدونة
                  </NavLink>
                </li>
                <li className="nav-item ">
                  <NavLink className="nav-link fw-semibold " to="/about">
                    من نحن
                  </NavLink>
                </li>
              </ul>
            </div>

            <div
              className="d-flex align-items-center gap-3 mt-2 mt-md-0"
              role="search"
            >
              <div className="search-icon for-border p-2 rounded-3 "></div>
              <button
                className="btn basic-btn fw-medium px-4 padding rounded-5"
                type="submit"
              >
                ابدأ بالقراءة
              </button>
              <i className="fa-solid fa-magnifying-glass "></i>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
