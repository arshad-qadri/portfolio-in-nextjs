import { useEffect, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Loader from "../components/Loader";
import ReactTypedComponent from "../components/ReactTyped";
import { FaLinkedin, FaGithubSquare } from "react-icons/fa";
import Link from "next/link";
import { domain } from "../variable";

export default function Home() {
  const [load, setLoad] = useState(true);
  const myLoader = ({ src }) => {
    return `${src}`;
  };
  useEffect(() => {
    setLoad(false);
  }, []);

  return (
    <>
      <Head>
        {/* <!-- Meta Title --> */}
        <title>Arshad Qadri | React & Next.js Developer Portfolio</title>

        {/* <!-- Meta Title --> */}
        <meta
          name="title"
          content="Arshad Qadri | React & Next.js Developer Portfolio"
        />
        {/* <!-- Meta Description --> */}
        <meta
          name="description"
          content="Hi, I'm Arshad Qadri — a passionate React and Next.js developer with 3.8 years of experience in building fast, responsive web applications. Check out my portfolio!"
        />
        <meta
          name="keywords"
          content="Arshad Qadri, React Developer, Frontend Developer, Next.js Developer, JavaScript Developer, Web Developer India, Portfolio, Pune Developer, UI Developer"
        />

        {/* <!-- Open Graph --> */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${domain}`} />
        <meta
          property="og:title"
          content="Arshad Qadri | Frontend Developer Portfolio"
        />
        <meta
          property="og:description"
          content="Experienced React.js and Next.js developer. Explore Arshad Qadri’s portfolio and skills."
        />
        <meta
          property="og:image"
          content={`${domain}/profile.jpg`}
        />

        {/* <!-- Twitter Card --> */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={domain} />
        <meta
          name="twitter:title"
          content="Arshad Qadri | Frontend Developer Portfolio"
        />
        <meta
          name="twitter:description"
          content="Experienced React.js and Next.js developer. Explore Arshad Qadri’s portfolio and skills."
        />
        <meta
          name="twitter:image"
          content={`${domain}/profile.jpg`}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://www.arshadqadri.site/#person",
                  "name": "Arshad Qadri",
                  "url": "https://www.arshadqadri.site/",
                  "jobTitle": "Frontend Developer",
                  "description":
                    "Arshad Qadri is a frontend developer specializing in React.js, Next.js, JavaScript, and modern web technologies.",
                  "sameAs": [
                    "https://www.linkedin.com/in/arshad-qadri/",
                    "https://www.instagram.com/arshadraza.01/",
                    "https://github.com/arshad-qadri",
                    "https://www.facebook.com/arshad.qadri.355"
                  ],
                  "knowsAbout": [
                    "React.js",
                    "Next.js",
                    "JavaScript",
                    "TypeScript",
                    "Redux",
                    "Frontend Development",
                    "Web Development"
                  ]
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.arshadqadri.site/#website",
                  "url": "https://www.arshadqadri.site/",
                  "name": "Arshad Qadri Portfolio",
                  "description":
                    "Official portfolio website of Arshad Qadri, a frontend developer specializing in React.js and Next.js.",
                  "inLanguage": "en",
                  "publisher": {
                    "@id": "https://www.arshadqadri.site/#person"
                  }
                },
                {
                  "@type": "WebPage",
                  "@id": "https://www.arshadqadri.site/#webpage",
                  "url": "https://www.arshadqadri.site/",
                  "name": "Arshad Qadri | React & Next.js Developer Portfolio",
                  "description":
                    "Explore the portfolio of Arshad Qadri, a frontend developer specializing in React.js, Next.js, JavaScript, and modern web technologies.",
                  "isPartOf": {
                    "@id": "https://www.arshadqadri.site/#website"
                  },
                  "about": {
                    "@id": "https://www.arshadqadri.site/#person"
                  },
                  "mainEntity": {
                    "@id": "https://www.arshadqadri.site/#person"
                  },
                  "inLanguage": "en"
                }
              ]
            })
          }}
        />

      </Head>

      {!load ? (
        <div className="home">
          <Image
            src={"/assets/img/bg.jpg"}
            loader={myLoader}
            layout={"fill"}
            objectFit={"cover"}
            alt={"bacground"}
          />
          <div className="leftside">
            <div className="left-container">
              <div>
                <div className="devider">
                  <Link href="https://www.linkedin.com/in/arshad-qadri/">
                    <a target="_blank" className="linkedin-icon" rel="referrer">
                      <FaLinkedin size={30} color="#fff" />
                    </a>
                  </Link>
                  <Link href="https://github.com/arshad-qadri">
                    <a target="_blank" className="github-icon" rel="referrer">
                      <FaGithubSquare size={30} color="#fff" />
                    </a>
                  </Link>
                </div>
              </div>
              <div className="">
                <h1>
                  Arshad <span className="lastname">Qadri</span>
                </h1>
                <div className="text">
                  <ReactTypedComponent />
                </div>
                <div className="btn-grp">
                  <a
                    href="/assets/resume/Arshad-React-Resume.pdf"
                    className="download-button"
                    download
                  >
                    Download Resume
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <Loader />
      )}
    </>
  );
}
