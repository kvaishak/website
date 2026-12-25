export function isTravelRoute(pathname) {
  return pathname === "/travels" || pathname?.startsWith("/travels/");
}
