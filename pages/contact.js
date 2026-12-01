import Head from "next/head";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Header from "../components/Header";
import Loader from "../components/Loader";
import Footer from "../layouts/Footer";
import { domain } from "../variable";
const MyMap = dynamic(() => import("../components/MyMap"), {
  ssr: false,
});
// import MyMap from "../components/MyMap";

const Contact = () => {
  const [load, setLoad] = useState(true);
  useEffect(() => {
    setLoad(false);
  }, []);
  return (
    <>
      <Head>
        {/* <!-- Meta Title --> */}
        <title>Contact Me | Hire Arshad Qadri - React Developer</title>
        {/* <!-- Meta Title --> */}
        <meta
          name="title"
          content="Contact Me | Hire Arshad Qadri - React Developer"
        />
        {/* <!-- Meta Description --> */}
        <meta
          name="description"
          content="Let's work together! Contact Arshad Qadri, a React & Next.js developer, via email or phone. Available for freelance and full-time opportunities."
        />
        <meta
          name="keywords"
          content="Contact Arshad Qadri, Hire React Developer, Reach Web Developer, Freelance React Developer, Frontend Developer Pune, Contact Form, Work with Arshad"
        />
        {/* <!-- Open Graph --> */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${domain}/contact`} />
        <meta
          property="og:title"
          content="Contact Arshad Qadri | React & Next.js Developer"
        />
        <meta
          property="og:description"
          content="Get in touch with Arshad Qadri for frontend development, freelance work, or collaboration opportunities."
        />
        <meta
          property="og:image"
          content={`${domain}/profile.jpg`}
        />

        {/* <!-- Twitter Card --> */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={`${domain}/contact`} />
        <meta
          name="twitter:title"
          content="Contact Arshad Qadri | React & Next.js Developer"
        />
        <meta
          name="twitter:description"
          content="Get in touch with Arshad Qadri for frontend development, freelance work, or collaboration opportunities."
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
                  "@id": `${domain}/#person`,
                  name: "Arshad Qadri",
                  url: domain,
                  email: "arshadqadri321@gmail.com",
                  telephone: "+918007330423",
                  contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "Professional Inquiries",
                    email: "arshadqadri321@gmail.com",
                    telephone: "+918007330423",
                    availableLanguage: ["English", "Hindi", "Urdu"]
                  }
                },
                {
                  "@type": "ContactPage",
                  "@id": `${domain}/contact#webpage`,
                  url: `${domain}/contact`,
                  name: "Contact Arshad Qadri",
                  description:
                    "Contact Arshad Qadri for React.js, Next.js frontend development projects, freelance work, and professional opportunities.",
                  inLanguage: "en",
                  mainEntity: {
                    "@id": `${domain}/#person`
                  },
                  isPartOf: {
                    "@type": "WebSite",
                    "@id": `${domain}/#website`
                  }
                }
              ]
            })
          }}
        />
      </Head>
      {!load ? (
        <div className="overFlow-scroll">
          <div className="page">
            <div className="container">
              <Header
                text="Contact"
                colorText="Me"
                desc="This is how you can reach me..."
              />
              <div className="contacts">
                <div className="row gy-3">
                  <div className="col-lg-6 col-md-12 col-sm-12">
                    <div className="w-100 contact">
                      <a href="mailto:arshadqadri321@gmail.com">
                        <span>Email : </span>&nbsp; arshadqadri321@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-12 col-sm-12">
                    <div className="w-100 contact">
                      <a href="tel:8007330423">
                        <span>Phone : </span>&nbsp; +918007330423
                      </a>
                    </div>
                  </div>
                  <div className="col-lg-12 col-md-12 col-sm-12">
                    <div className="w-100 contact">
                      <a href="#">
                        <span>Address : </span>&nbsp; Prakshnagar, Kupwad road,
                        Sangli 416416.
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <MyMap />
          </div>
          <Footer />
        </div>
      ) : (
        <Loader />
      )}
    </>
  );
};

export default Contact;
