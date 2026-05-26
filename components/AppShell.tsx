"use client";
import * as React from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

const MOBILE_BP = 768;

export const AppShell = ({ children }: { children: React.ReactNode }) => {
  // Desktop-only: icon-only sidebar
  const [collapsed, setCollapsed] = React.useState(false);
  // Mobile/tablet-only: drawer open
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const update = () => setIsMobile(window.innerWidth <= MOBILE_BP);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Sidebar nav items also call onNavigate() to close the drawer
  // immediately (no flash of the panel during route transition). This
  // effect is the safety net for navigation that happens any other way —
  // browser back/forward, programmatic router.push, etc.
  const pathname = usePathname();
  React.useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const toggleMenu = () => {
    if (isMobile) setDrawerOpen((v) => !v);
    else setCollapsed((v) => !v);
  };

  const shellClass = [
    "shell",
    !isMobile && collapsed ? "collapsed" : "",
    isMobile && drawerOpen ? "drawer-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={shellClass}>
      {isMobile && <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)} />}
      <Sidebar onNavigate={() => setDrawerOpen(false)} />
      <main className="main">
        <Topbar onMenuClick={toggleMenu} />
        {children}
      </main>
    </div>
  );
};
