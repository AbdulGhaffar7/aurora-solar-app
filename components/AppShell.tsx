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

  // Always close the drawer when the route changes (auto-close on nav select)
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
