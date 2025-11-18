import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";

import { faMailBulk } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTwitter,
  faGithub,
  faStackOverflow,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";

import Logo from "../components/common/logo";
import Footer from "../components/common/footer";
import NavBar from "../components/common/navBar";
import AllProjects from "../components/projects/allProjects";

import INFO from "../data/user";
import SEO from "../data/seo";

import "./styles/homepage.css";

const Homepage = () => {
  const [stayLogo, setStayLogo] = useState(false);
  const [logoSize, setLogoSize] = useState(80);
  const [oldLogoSize, setOldLogoSize] = useState(80);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      let scroll = Math.round(window.pageYOffset, 2);
      let newLogoSize = 80 - (scroll * 4) / 10;

      if (newLogoSize < oldLogoSize) {
        if (newLogoSize > 40) {
          setLogoSize(newLogoSize);
          setOldLogoSize(newLogoSize);
          setStayLogo(false);
        } else {
          setStayLogo(true);
        }
      } else {
        setLogoSize(newLogoSize);
        setStayLogo(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [logoSize, oldLogoSize]);

  const currentSEO = SEO.find((item) => item.page === "home");

  const logoStyle = {
    display: "flex",
    position: stayLogo ? "fixed" : "relative",
    top: stayLogo ? "3vh" : "auto",
    zIndex: 999,
    border: stayLogo ? "1px solid white" : "none",
    borderRadius: stayLogo ? "50%" : "none",
    boxShadow: stayLogo ? "0px 4px 10px rgba(0, 0, 0, 0.25)" : "none",
  };

  return (
    <React.Fragment>
      <Helmet>
        <title>{INFO.main.title}</title>
        <meta name="description" content={currentSEO.description} />
        <meta name="keywords" content={currentSEO.keywords.join(", ")} />
      </Helmet>

      <div className="page-content">
        <NavBar active="home" />
        <div className="content-wrapper">
          <div className="homepage-logo-container">
            <div style={logoStyle}>
              <Logo width={logoSize} link={false} />
            </div>
          </div>

          <div className="homepage-container">
            <div className="homepage-first-area">
              <div className="homepage-first-area-left-side">
                <div className="title homepage-title">
                  {INFO.homepage.title}
                </div>

                <div className="subtitle homepage-subtitle">
                  {INFO.homepage.description}
                </div>
              </div>

              <div className="homepage-first-area-right-side">
                <div className="homepage-image-container">
                  <div className="homepage-image-wrapper">
                    <img
                      src="tisha.png"
                      alt="about"
                      className="homepage-image"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="homepage-socials">
              {/* <a href={INFO.socials.twitter} target="_blank" rel="noreferrer">
                <FontAwesomeIcon
                  icon={faTwitter}
                  className="homepage-social-icon"
                />
              </a> */}
              {/* <a href={INFO.socials.github} target="_blank" rel="noreferrer">
                <FontAwesomeIcon
                  icon={faGithub}
                  className="homepage-social-icon"
                />
              </a> */}
              {/* <a
                href={INFO.socials.stackoverflow}
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon
                  icon={faStackOverflow}
                  className="homepage-social-icon"
                />
              </a> */}
              {/* <a href={INFO.socials.instagram} target="_blank" rel="noreferrer">
                <FontAwesomeIcon
                  icon={faInstagram}
                  className="homepage-social-icon"
                />
              </a> */}
              {/* <a
                href={`mailto:${INFO.main.email}`}
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon
                  icon={faMailBulk}
                  className="homepage-social-icon"
                />
              </a> */}
            </div>

            <div className="homepage-projects">
				<h2 className="homepage-section-title">Projects</h2>
              <AllProjects />
            </div>

            {/* --- Work Experience Section --- */}
            <div className="homepage-workexp">
              <h2 className="homepage-section-title">Experience</h2>

              <div className="workexp-list">
                {/* Each card: logo column + text column */}
                <div className="workexp-item">
                  <img
                    src="neu.png"
                    alt="Khoury College"
                    className="workexp-logo"
                  />
                  <div className="workexp-content">
                    <h3>
                      Research Assistant · Khoury College of Computer Sciences
                    </h3>
                    <p className="workexp-duration">
                      May 2025 – Present · Boston, MA
                    </p>
                    <ul>
                      <li>
                        Conducting deep learning research on{" "}
                        <strong>lung cancer malignancy prediction</strong> using
                        the LIDC-IDRI dataset.
                      </li>
                      <li>
                        Implemented 2.5D Swin Transformer achieving 96%
                        accuracy in malignancy classification.
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="workexp-item">
                  <img
                    src="webtual.png"
                    alt="Webtual Technologies"
                    className="workexp-logo"
                  />
                  <div className="workexp-content">
                    <h3>Data Engineer · Webtual Technologies Pvt. Ltd.</h3>
                    <p className="workexp-duration">
                      Jan 2024 – Dec 2024 · Ahmedabad, India
                    </p>
                    <ul>
                      <li>
                        Designed and deployed <strong>Power BI dashboards</strong>{" "}
                        (Airport Balance Scorecard, Cybersecurity KPIs).
                      </li>
                      <li>
                        Optimized SQL pipelines and implemented incremental
                        refresh reducing load time by 40%.
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="workexp-item">
                  <img
                    src="ybi.png"
                    alt="YBI Foundation"
                    className="workexp-logo"
                  />
                  <div className="workexp-content">
                    <h3>Business & Data Analytics Intern · YBI Foundation</h3>
                    <p className="workexp-duration">
                      Jul 2023 – Aug 2023 · Remote
                    </p>
                    <ul>
                      <li>
                        Developed university admission prediction tool using
                        Python and Random Forest, improving accuracy by 20%.
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="workexp-item">
                  <img
                    src="coincent.png"
                    alt="Coincent.ai"
                    className="workexp-logo"
                  />
                  <div className="workexp-content">
                    <h3>Machine Learning Engineer · Coincent.ai</h3>
                    <p className="workexp-duration">
                      Jul 2022 – Oct 2022 · Remote
                    </p>
                    <ul>
                      <li>
                        Built CNN-based steering control for a self-driving car
                        prototype using real-time image inputs.
                      </li>
                      <li>
                        Enhanced inference speed using TensorBoard-driven
                        performance tuning.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="page-footer">
              <Footer />
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Homepage;
