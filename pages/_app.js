import "../styles/globals.css";
import "../styles/notion.css";

import { Analytics } from "@vercel/analytics/react";
import { ThemeProvider } from "next-themes";
import Menu from "../components/Menu/menu";
import { Toaster } from "react-hot-toast";
import { isTravelRoute } from "../lib/travel-route";

function filterAnalytics(event) {
  return isTravelRoute(new URL(event.url).pathname) ? null : event;
}

function MyApp({ Component, pageProps, router }) {
  const localOnly = isTravelRoute(router.pathname);

  return (
    <ThemeProvider attribute="class" value={{ dark: "dark-theme" }}>
      <Toaster
        toastOptions={{
          duration: 1500,
          style: {
            padding: "3px",
            borderRadius: "6px",
            fontSize: "14px",
          },
        }}
      />
      <Menu localOnly={localOnly} />
      <Component {...pageProps} />
      {!localOnly && <Analytics beforeSend={filterAnalytics} />}
    </ThemeProvider>
  );
}

export default MyApp;
