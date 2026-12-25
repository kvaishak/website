// Template for Containing the Header and the content and the footer for Normal Page

import React from "react";
import ClientOnly from "./ClientOnly";
import Head from "next/head";
import Footer from "../components/Footer/footer";
import util from "../styles/util.module.css";
import { isTravelRoute } from "../lib/travel-route";

const siteUrl = "https://www.vaishak.de";
const siteName = "Vaishak Kaippanchery";

const PageContainer = ({ children, title, description, canonicalPath, clientOnly, noIndex }) => {
  const pageTitle = title ? `${title} | ${siteName}` : siteName;
  const pageDescription = description ||
    "Vaishak Kaippanchery, Senior Software Engineer at Miro working on browser rendering and performance.";
  const canonicalUrl = canonicalPath ? new URL(canonicalPath, siteUrl).href : null;
  const imageURL = new URL("/api/og", siteUrl);
  imageURL.search = new URLSearchParams({
    title: title || siteName,
    description: pageDescription,
  }).toString();

  const headerContent = (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      {noIndex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:image" content={imageURL.href} />
      {/* Twitter OG Tags */}
      <meta name="twitter:card" content="summary_large_image"></meta>
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:site" content="@kvaishark" />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={imageURL.href} />
      <link rel="icon" href="/favicon.ico" />
    </Head>
  );

  const content = (
    <div className={util.container}>
      {children}
      <Footer localOnly={isTravelRoute(canonicalPath)} />
    </div>
  );

  return clientOnly === true ? (
    <React.Fragment>
      {headerContent}
      <ClientOnly>{content}</ClientOnly>
    </React.Fragment>
  ) : (
    <React.Fragment>
      {headerContent}
      {content}
    </React.Fragment>
  );
};

export default PageContainer;
