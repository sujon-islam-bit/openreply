import Link from "next/link";
import type { ReactNode } from "react";
import { geist, inter } from "./font";
import { LogoMark } from "./logo";
import { SiteNav, type NavLink } from "./nav";
import "@/app/site.css";

export const siteClass = `site ${geist.className} ${inter.variable}`;

export function SiteHeader({ active }: { active?: string }) {
  void active;
  const links: NavLink[] = [
    { label: "How it works", href: "/#how" },
    { label: "Self-host it", href: "/#setup" },
  ];
  return <SiteNav links={links} />;
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Link href="/" className="wordmark">
              <LogoMark className="wordmark-mark" />
              <span>OpenReply</span>
            </Link>
            <p className="caption-5">
              Open source Instagram comment-to-DM automation.
            </p>
          </div>
          <nav className="footer-cols" aria-label="Footer navigation">
            <div className="footer-col">
              <h4>Legal</h4>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/data-deletion">Data deletion</Link>
            </div>
          </nav>
        </div>
        <div className="footer-bottom caption-5">
          <span>The Algorithm AI</span>
        </div>
      </div>
    </footer>
  );
}

export function SitePage({
  children,
  active,
}: {
  children: ReactNode;
  active?: string;
}) {
  return (
    <div className={siteClass}>
      <a className="skip button-sm" href="#main">
        Skip to content
      </a>
      <SiteHeader active={active} />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}
