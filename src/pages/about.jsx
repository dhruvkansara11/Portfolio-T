import React, { useEffect } from "react";
import { Helmet } from "react-helmet";

import NavBar from "../components/common/navBar";
import Footer from "../components/common/footer";
import Logo from "../components/common/logo";
import Socials from "../components/about/socials";

import INFO from "../data/user";
import SEO from "../data/seo";

import "./styles/about.css";

const About = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	const currentSEO = SEO.find((item) => item.page === "about");

	return (
		<React.Fragment>
			<Helmet>
				<title>{`About | ${INFO.main.title}`}</title>
				<meta name="description" content={currentSEO.description} />
				<meta
					name="keywords"
					content={currentSEO.keywords.join(", ")}
				/>
			</Helmet>

			<div className="page-content">
				<NavBar active="about" />
				<div className="content-wrapper">
					<div className="about-logo-container">
						<div className="about-logo">
							<Logo width={46} />
						</div>
					</div>

					<div className="about-container">
						<div className="about-main">
							<div className="about-right-side">
								<div className="title about-title">
									{INFO.about.title}
								</div>

								<div className="subtitle about-subtitle">
									{INFO.about.description}
								</div>

								{/* --- Added detailed about section --- */}
								<div className="about-extra">
									<p>
										I'm currently pursuing my <strong>Master’s in Computer Science</strong> at 
										<strong> Northeastern University</strong>, where I work as a 
										<strong> Research Assistant</strong> at the Khoury College of Computer Sciences. 
										My research focuses on applying <strong>Deep Learning</strong> and 
										<strong> Computer Vision</strong> techniques to analyze 
										medical imaging datasets, particularly for <strong>lung cancer detection</strong> 
										using the LIDC-IDRI dataset. I’ve implemented architectures such as 
										Swin Transformers and U-Net variants for high-precision nodule classification.
									</p>

									<p>
										Additionally, I serve as a <strong>Graduate Teaching Assistant</strong> for 
										CS5130 – <em>Applied Programming and Data Processing for AI</em>, 
										where I mentor 40+ students in Python, data science workflows, 
										and numerical computation best practices. Teaching has strengthened 
										my ability to communicate complex technical ideas clearly and effectively.
									</p>

									<p>
										Previously, I worked as a <strong>Data Engineer Intern</strong> at 
										<strong> Webtual Technologies Pvt. Ltd.</strong>, where I developed 
										and automated <strong>Power BI dashboards</strong> for clients in 
										aviation, cybersecurity, and law. I optimized SQL data pipelines 
										and implemented incremental refreshes, improving dashboard performance 
										by 40% for large-scale datasets.
									</p>

									<p>
										I also gained valuable hands-on experience in machine learning and analytics 
										during my internships at <strong>YBI Foundation</strong> and 
										<strong> Coincent.ai</strong>, where I worked on predictive modeling 
										and computer vision tasks, including building a CNN-based steering control 
										system for a self-driving car prototype.
									</p>

									<p>
										I’m passionate about bridging the gap between data and decision-making through 
										intelligent systems — combining my background in software development, 
										machine learning, and research to build impactful, data-driven solutions. 
										I enjoy collaborative environments where innovative ideas turn into 
										deployable, real-world applications.
									</p>
								</div>
							</div>

							{/* --- Left Image Section --- */}
							<div className="about-left-side">
								<div className="about-image-container">
									<div className="about-image-wrapper">
										<img
											src="tisha.jpg"
											alt="about"
											className="about-image"
										/>
									</div>
								</div>

								<style jsx>{`
									.about-image-container {
										display: flex;
										justify-content: center;
										align-items: center;
									}

									.about-image-wrapper {
										overflow: hidden;
										border-radius: 20px;
										box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
										width: 320px;
										height: auto;
									}

									.about-image {
										width: 100%;
										height: auto;
										object-fit: cover;
										border-radius: 20px;
										transform: rotate(0deg);
										transition: transform 0.3s ease-in-out;
									}

									.about-image:hover {
										transform: scale(1.02);
									}
									.about-extra {
										text-align: justify;       /* aligns text evenly */
										line-height: 1.7;          /* better readability */
										color: #333;               /* softer dark gray for long text */
										font-size: 15.5px;
										margin-top: 20px;
									}
								`}</style>

								{/* <div className="about-socials">
									<Socials />
								</div> */}
							</div>
						</div>

						<div className="about-socials-mobile">
							<Socials />
						</div>
					</div>

					<div className="page-footer">
						<Footer />
					</div>
				</div>
			</div>
		</React.Fragment>
	);
};

export default About;
