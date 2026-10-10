
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://example.com"),

  title: {
    default:
      "Umair Tufail | Full-Stack Next.js Developer",
    template: "%s | Umair Tufail",
  },

  description:
    "Umair Tufail is a Full-Stack Next.js Developer building SaaS products, web applications, eCommerce platforms and SEO-focused websites.",

  keywords: [
    "Umair Tufail",
    "Next.js Developer",
    "Full Stack Developer",
    "React Developer",
    "SaaS Developer",
    "eCommerce Developer",
    "Technical SEO",
    "Web Developer Pakistan",
  ],

  authors: [{ name: "Umair Tufail" }],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Umair Tufail | Full-Stack Developer",
    description:
      "Next.js, SaaS, eCommerce and production-ready web applications.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
