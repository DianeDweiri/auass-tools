import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import "./globals.css";

const body = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["400", "700"], variable: "--body" });

export const metadata: Metadata = {
  title: "أدوات الفلك | الاتحاد العربي لعلوم الفضاء والفلك",
  description: "أدوات وتطبيقات فلكية من الاتحاد العربي لعلوم الفضاء والفلك",
};

const links = [
  ["/", "الرئيسية"],
  ["/#about", "عن المنصة"],
  ["/#fields", "مجالاتنا"],
  ["/#tools", "الأدوات الفلكية"],
  ["/#team", "القائمون على العمل"],
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning lang="ar" dir="rtl" className={body.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'dark'}catch(e){}" }} />
      </head>
      <body>
        <header className="site-header">
          <div className="wrap header-row">
            <Link href="/" className="brand">
              <img src="/logo.png" alt="" width={60} height={60} />
              <span><strong>الاتحاد العربي</strong><small>لعلوم الفضاء والفلك</small></span>
            </Link>
            <nav>
              {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
            <div className="header-actions">
              <ThemeToggle />
              <a href="https://auass.com/" target="_blank" rel="noopener noreferrer" className="btn-ghost">موقع الاتحاد</a>
            </div>
          </div>
        </header>
        {children}
        <footer className="footer">
          <p className="wrap">الاتحاد العربي لعلوم الفضاء والفلك، تأسس عام 1419هـ / 1998م</p>
        </footer>
      </body>
    </html>
  );
}
