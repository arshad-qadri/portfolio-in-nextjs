import Head from "next/head";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Loader from "../components/Loader";
import Footer from "../layouts/Footer";
import { domain } from "../variable";

const About = () => {
  const [load, setLoad] = useState(true);
  useEffect(() => {
    setLoad(false);
  }, []);
  const jobs = [
    {
      workshop: "Modern Agile Technologies",
      designation: "Frontend Engineer",
      text: "January 2026 to Present\nCurrently working on frontend development, building modern web applications using React.js, Next.js, JavaScript, and TypeScript.",
    },
    {
      workshop: "Neosoft Technologies",
      designation: "Software Engineer",
      text: "February 2025 to August 2025\nWorked on frontend development, building scalable applications and improving UI/UX using modern web technologies.",
    },
    {
      workshop: "Technizoit",
      designation: "Fullstack Developer",
      text: "September 2024 to October 2024 (2 months)\nWorked with React.js for frontend development and Node.js, Express.js, MongoDB, and MySQL for backend development.",
    },
    {
      workshop: "Explarity Solution Pvt Ltd",
      designation: "Front-End Developer",
      text: "March 2022 to August 2024 (2 years 6 months)\nHandled complete project development from scratch to production. Integrated RESTful APIs, implemented complex functionalities, and optimized applications for SEO using React.js and Next.js.",
    },
    {
      workshop: "7Seasol",
      designation: "Front-End Developer",
      text: "August 2021 to February 2022 (7 months)\nWorked on React.js and frontend development, building responsive user interfaces and maintaining web applications.",
    },
  ]

  const myLoader = ({ src }) => {
    return `${src}`;
  };
  return (
    <>
      <Head>
        <title>
          About Arshad Qadri | Software Engineer & React Developer
        </title>

        <meta
          name="description"
          content="Learn about Arshad Qadri, a Software Engineer and Frontend Developer with 5 years of experience in React.js, Next.js, JavaScript, and TypeScript. Explore his professional experience, skills, and education."
        />

        <meta
          name="keywords"
          content="About Arshad Qadri, Arshad Qadri Software Engineer, Arshad Qadri React Developer, Frontend Developer, React.js Developer, Next.js Developer, Software Engineer Maharashtra"
        />

        <meta name="author" content="Arshad Qadri" />
        <meta name="robots" content="index, follow" />

        <meta property="og:type" content="profile" />
        <meta property="og:url" content={`${domain}/about`} />
        <meta
          property="og:title"
          content="About Arshad Qadri | Software Engineer"
        />
        <meta
          property="og:description"
          content="Explore Arshad Qadri's professional journey, education, and experience in React.js, Next.js, and frontend development."
        />
        <meta
          property="og:image"
          content={`${domain}/assets/img/profile2.jfif`}
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="About Arshad Qadri | Software Engineer"
        />
        <meta
          name="twitter:description"
          content="Explore my professional experience, education, and frontend development skills."
        />
        <meta
          name="twitter:image"
          content={`${domain}/assets/img/profile2.jfif`}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AboutPage",
              "@id": `${domain}/about#webpage`,
              url: `${domain}/about`,
              name: "About Arshad Qadri",
              description:
                "Learn about Arshad Qadri, Software Engineer and Frontend Developer specializing in React.js and Next.js.",
              mainEntity: {
                "@id": `${domain}/#person`,
              },
              isPartOf: {
                "@id": `${domain}/#website`,
              },
            }),
          }}
        />
      </Head>
      {!load ? (
        <div className="overFlow-scroll">
          <div className="page">
            <div className="container">
              <Header
                text="About"
                colorText="Me"
                desc="Let me tell you a few things..."
              />
              <div className="details">
                <div className="row">
                  <div className="col-lg-4 col-md-4 col-sm-12 d-flex justify-content-center align-items-start">
                    <div className="profile">
                      <Image
                        src={"/assets/img/profile2.jfif"}
                        loader={myLoader}
                        width={"250px"}
                        height={"250px"}
                        objectFit={"cover"}
                        className="profile-img"
                        alt="profile"
                      />
                    </div>
                  </div>
                  <div className="col-lg-8 col-md-8 col-sm-12">
                    <div className="detail-text">
                      <h5>BIO</h5>

                      <p>
                        I&apos;m Arshad Qadri, a dedicated Frontend Developer with 5 years of
                        experience and a BCA degree from Shivaji University, Kolhapur
                        (2020). I specialize in building fast, responsive, and SEO-friendly
                        web applications using React.js, Next.js, JavaScript, and
                        TypeScript. My skill set includes HTML, CSS, Bootstrap, Tailwind
                        CSS, Chakra UI, and Reactstrap for UI development, along with
                        Redux for efficient state management. I also have backend
                        experience using Node.js, Express.js, and databases like MongoDB
                        and MySQL. Currently, I am working at Modern Agile Technologies
                        as a Frontend Engineer.
                      </p>

                      <p>
                        Thank you for considering my profile. I look forward to
                        the prospect of collaborating on exciting projects.
                      </p>
                    </div>
                  </div>
                  <div className="row gy-4 mx-0 mb-5">
                    {jobs.map((item, ind) => (
                      <div className="col-lg-6 col-sm-12" key={ind}>
                        <div className="job-info">
                          <h3>{item.workshop}</h3>
                          <h5> {item.designation} </h5>
                          <p
                            dangerouslySetInnerHTML={{ __html: `${item.text}` }}
                          ></p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      ) : (
        <Loader />
      )}
    </>
  );
};

export default About;
