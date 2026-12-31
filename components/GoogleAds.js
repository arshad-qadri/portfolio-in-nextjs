import Script from "next/script";

export default function GoogleAd() {
  return (
    <>
      <Script
        id="google-adsense"
        async
        strategy="afterInteractive"
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4940964225280914"
        crossOrigin="anonymous"
        onReady={() => {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        }}
      />

      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-4940964225280914"
        data-ad-slot="3966704002"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </>
  );
}