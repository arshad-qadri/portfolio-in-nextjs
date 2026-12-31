import Head from "next/head";
import Layouts from "../layouts/Layouts";
import "../styles/globals.css";
import "bootstrap/dist/css/bootstrap.css";
import { useRouter } from "next/router";
import { domain, googleSiteVerificationCode } from "../variable";

function MyApp({ Component, pageProps }) {
  const router = useRouter();

  const currentPath = router.asPath.split(/[?#]/)[0];

  const normalizedPath =
    currentPath === "/" ? "" : currentPath.replace(/\/+$/, "");

  const canonicalUrl = `${domain}${normalizedPath}`;

  return (
    <>
      <Head>
        <meta
          name="google-site-verification"
          content={googleSiteVerificationCode}
        />

        <meta name="robots" content="index, follow" />

        <link rel="canonical" href={canonicalUrl} />

        <link rel="icon" href="/arshad.png" />

        <meta charSet="UTF-8" />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />
        <meta name="google-adsense-account" content="ca-pub-4940964225280914"></meta>
        <meta name="author" content="Arshad Qadri" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4940964225280914"
          crossOrigin="anonymous"></script>
      </Head>

      <Layouts>
        <Component {...pageProps} />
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
      </Layouts>
    </>
  );
}

export default MyApp;