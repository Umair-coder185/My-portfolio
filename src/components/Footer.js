
import Link from "next/link";

const socials = [
  {
    name: "GitHub",
    url: "https://github.com/Umair-coder185",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/umair-nextjs-dev",
  },
  {
    name: "Upwork",
    url: "https://www.upwork.com/freelancers/~011bf9f4557bb28a52?mp_source=share",
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-top">
          <Link href="/" className="brand">
            umair<span>.</span>
            <span className="brand-suffix">dev</span>
          </Link>

          <div className="footer-socials">
            {socials.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.name} ↗
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Umair Tufail.
            Built with Next.js.
          </p>

          <Link href="/#top">Back to top ↑</Link>
        </div>
      </div>
    </footer>
  );
}
