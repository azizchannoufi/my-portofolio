import React from "react";
import { Helmet } from "react-helmet-async";

const SEO = ({
  title,
  description,
  keywords,
  image,
  url,
  type = "website",
}) => {
  const siteUrl = "https://your-domain.netlify.app";
  const defaultImage = `${siteUrl}/Images/readme-img.png`;
  const fullTitle = title
    ? `${title} | Aziz Channoufi Portfolio`
    : "Aziz Channoufi | Mobile Developer & Full Stack Developer Portfolio";
  const fullDescription =
    description ||
    "Mobile Developer and Full Stack Developer from Tunisia. Specialized in React.js, Node.js, JavaScript, Dart, Mobile Development, Blockchain, and Web Technologies.";

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={fullDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={url || siteUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url || siteUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:image" content={image || defaultImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url || siteUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={image || defaultImage} />
    </Helmet>
  );
};

export default SEO;
