import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const description =
  "Software engineer in Tallinn, Estonia. 30+ iOS and Android apps shipped with SwiftUI, Kotlin and Flutter, like Hetku, Ringo and Questlock. Open to freelance.";

export const metadata: Metadata = {
  metadataBase: new URL("https://meliharik.dev"),
  title: {
    default: "Melih Arık - Software Engineer and App Developer in Tallinn",
    template: "%s - Melih Arık",
  },
  description,
  keywords: [
    "Melih Arık",
    "Software Engineer",
    "Mobile Developer",
    "iOS Developer",
    "Android Developer",
    "SwiftUI",
    "Kotlin",
    "Flutter",
    "React Native",
    "Tallinn",
    "Estonia",
  ],
  authors: [{ name: "Melih Arık", url: "https://meliharik.dev" }],
  creator: "Melih Arık",
  openGraph: {
    type: "profile",
    firstName: "Melih",
    lastName: "Arık",
    locale: "en_US",
    url: "https://meliharik.dev",
    title: "Melih Arık - Software Engineer",
    description:
      "Software engineer in Tallinn, Estonia. Building iOS and Android apps with SwiftUI, Kotlin, Flutter and React Native.",
    siteName: "Melih Arık",
  },
  twitter: {
    card: "summary_large_image",
    title: "Melih Arık - Software Engineer",
    description: "Software engineer in Tallinn, Estonia.",
    creator: "@melihify",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

// Runs before anything paints. Sets the theme, then keeps visits that are not
// real ones out of the analytics: any host but meliharik.dev (deploy previews,
// localhost), and any browser that once opened the site with ?notrack, which
// is how I leave my own visits out. ?track undoes it.
const boot = [
  "try{var l=localStorage;",
  "if(l.theme==='dark'||(!('theme' in l)&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark');",
  "var q=location.search;",
  "if(/[?&]notrack\\b/.test(q))l.notrack='1';else if(/[?&]track\\b/.test(q))l.removeItem('notrack');",
  "if(location.hostname!=='meliharik.dev'||l.notrack==='1'){window.__notrack=true;",
  GA_ID ? `window['ga-disable-${GA_ID}']=true;` : "",
  "}}catch(e){}",
].join("");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={geist.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body className="bg-white font-sans text-neutral-800 antialiased transition-colors dark:bg-neutral-950 dark:text-neutral-300">
        {children}
        {CLARITY_ID && (
          <Script id="ms-clarity" strategy="afterInteractive">
            {`if(!window.__notrack){(function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_ID}");}`}
          </Script>
        )}
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
