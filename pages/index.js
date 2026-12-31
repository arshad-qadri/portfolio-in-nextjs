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
        <title>
          Arshad Qadri | Software Engineer & React.js Developer Portfolio
        </title>

        <meta
          name="description"
          content="Arshad Qadri is a Software Engineer and Frontend Developer specializing in React.js, Next.js, JavaScript, and TypeScript, with 5 years of professional experience. Explore his projects, skills, and portfolio."
        />

        <meta
          name="keywords"
          content="Arshad Qadri, Arshad Qadri Portfolio, Arshad Qadri Software Engineer, Arshad Qadri React Developer, React.js Developer, Next.js Developer, Frontend Developer India, Software Engineer Maharashtra, React Developer Sangli, React Developer Pune, React Developer Mumbai, JavaScript Developer, TypeScript Developer, Hire Arshad Qadri"
        />

        <meta name="author" content="Arshad Qadri" />

        <meta name="robots" content="index, follow" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content={domain} />
        <meta
          property="og:title"
          content="Arshad Qadri | Software Engineer & React.js Developer"
        />
        <meta
          property="og:description"
          content="Explore Arshad Qadri's portfolio, professional experience, and projects in React.js, Next.js, JavaScript, and TypeScript."
        />
        <meta property="og:image" content={`${domain}/profile.jpg`} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={domain} />
        <meta
          name="twitter:title"
          content="Arshad Qadri | Software Engineer & React.js Developer"
        />
        <meta
          name="twitter:description"
          content="Explore Arshad Qadri's portfolio, professional experience, and frontend development projects."
        />
        <meta name="twitter:image" content={`${domain}/profile.jpg`} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": `${domain}/#person`,
                  name: "Arshad Qadri",
                  url: domain,
                  image: `${domain}/assets/img/profile2.jfif`,
                  jobTitle: "Frontend Engineer",
                  description:
                    "Arshad Qadri is a Software Engineer and Frontend Engineer specializing in React.js, Next.js, JavaScript, and TypeScript.",
                  worksFor: {
                    "@type": "Organization",
                    name: "Modern Agile Technologies"
                  },
                  knowsAbout: [
                    "React.js",
                    "Next.js",
                    "JavaScript",
                    "TypeScript",
                    "Redux",
                    "RTK Query",
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "MySQL",
                    "Frontend Development",
                    "Web Development"
                  ],
                  sameAs: [
                    "https://www.linkedin.com/in/arshad-qadri/",
                    "https://www.instagram.com/arshadraza.01/",
                    "https://github.com/arshad-qadri",
                    "https://www.facebook.com/arshad.qadri.355"
                  ]
                },
                {
                  "@type": "WebSite",
                  "@id": `${domain}/#website`,
                  url: domain,
                  name: "Arshad Qadri Portfolio",
                  description:
                    "Official portfolio of Arshad Qadri, Software Engineer and React.js and Next.js Developer.",
                  inLanguage: "en",
                  publisher: {
                    "@id": `${domain}/#person`
                  }
                },
                {
                  "@type": "WebPage",
                  "@id": `${domain}/#webpage`,
                  url: domain,
                  name: "Arshad Qadri | Software Engineer & React.js Developer Portfolio",
                  description:
                    "Explore Arshad Qadri's professional portfolio, technical skills, projects, and experience as a Frontend Engineer.",
                  isPartOf: {
                    "@id": `${domain}/#website`
                  },
                  about: {
                    "@id": `${domain}/#person`
                  },
                  mainEntity: {
                    "@id": `${domain}/#person`
                  },
                  inLanguage: "en"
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
      <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4940964225280914"
          crossOrigin="anonymous"></script>
        {/* <!-- First add --> */}
        <ins className="adsbygoogle"
          style="display:block"
          data-ad-client="ca-pub-4940964225280914"
          data-ad-slot="3966704002"
          data-ad-format="auto"
          data-full-width-responsive="true"></ins>
        <script>
          (adsbygoogle = window.adsbygoogle || []).push({ });
        </script>
    </>
  );
}
