import React, { useEffect, useState } from "react";
import useCurrentWidth from "../../customHooks/Resizer";
import Contact from "../Contact/contact";

import styles from "../Menu/menu.module.css";
import Link from "next/link";
import { ThemeChanger, ThemeChangerMobile } from "../Theme/theme";
import Image from "next/image";
import { useRouter } from "next/router";
import { useTheme } from "next-themes";

const mobileWidthCutOff = 700;

export default function Menu() {
  const [click, setClick] = useState(false);
  const { theme } = useTheme();
  const width = useCurrentWidth();
  const router = useRouter();

  const iconClassName = theme == "light" ? "" : "iconInvert";

  const navMenuItems = [
    {
      label: "work",
      path: "/work",
    },
    {
      label: "now",
      path: "/now",
    },
    // {
    //   label: "notes",
    //   path: "/notes",
    // },
    // {
    //   label: "travels",
    //   path: "/travels",
    // },
  ];

  useEffect(() => {
    if (width > mobileWidthCutOff) setClick(false);
  }, [width]);

  useEffect(() => {
    if (!click) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [click]);

  const navigationContainerStyle = `${styles.container} ${
    click ? styles.click : ""
  }`;

  return (
    <div
      className={navigationContainerStyle}
      onClick={(event) => {
        if (event.target === event.currentTarget) setClick(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && click && !event.defaultPrevented) {
          setClick(false);
          document.getElementById("mobile-menu-toggle")?.focus();
        }
      }}
    >
      <div className={styles.navContainer}>
        <div className={styles.homeContainer}>
          <Link href="/" onClick={() => setClick(false)} aria-label="Home">
            <div className={styles.logoContainer}>
              shak<span>.</span>
              {/* <Image
                priority
                src={`/icons/Logo.png`}
                height={20}
                width={20}
                alt="Theme-changer"
                // onClick={clickHander}
              /> */}
            </div>
          </Link>

          <div className={styles.MenuItemsContainer}>
            <Contact label="Let's Chat" />

            <button
              type="button"
              className={styles.MenuIconContainer}
              onClick={() => setClick((open) => !open)}
              id="mobile-menu-toggle"
              aria-expanded={click}
              aria-controls="primary-navigation"
              aria-label={click ? "Close menu" : "Open menu"}
            >
              <Image
                priority
                className={iconClassName}
                src={`/icons/Menu.svg`}
                height={20}
                width={20}
                alt=""
              />
            </button>
          </div>
        </div>

        <nav id="primary-navigation" aria-label="Primary" className={`${styles.itemsContainer} ${styles.center}`}>
          {navMenuItems.map((navMenu) => (
            <div
              key={navMenu.path}
              className={styles.navMenuItemsContainer}
            >
              <Link
                href={navMenu.path}
                className={
                  navMenu.path === router.pathname ? styles.selected : ""
                }
                onClick={() => setClick(false)}
                aria-current={navMenu.path === router.pathname ? "page" : undefined}
              >
                {navMenu.label}
              </Link>
            </div>
          ))}
        </nav>
        <div className={`${styles.itemsContainer} ${styles.right}`}>
          <Contact label="Let's Chat" />
          <ThemeChanger />
        </div>

        <div className={styles.mobileThemeContainer}>
          <ThemeChangerMobile />
        </div>
      </div>
    </div>
  );
}
