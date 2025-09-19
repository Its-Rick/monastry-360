import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background/60">
      <div className="container py-10 grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold mb-3">Monastery360</h3>
          <p className="text-sm text-foreground/70">
            A digital heritage platform to explore Sikkim’s monasteries,
            culture, and festivals with immersive experiences.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-2">Tourism & Resources</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="https://www.sikkimtourism.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary"
              >
                Sikkim Tourism
              </a>
            </li>
            <li>
              <a
                href="https://en.wikipedia.org/wiki/Monasteries_of_Sikkim"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary"
              >
                Monasteries of Sikkim
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-2">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="mailto:contact@monastery360.org"
                className="hover:text-primary"
              >
                contact@monastery360.org
              </a>
            </li>
            <li>
              <Link to="/auth" className="hover:text-primary">
                Sign in to manage listings
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-foreground/70">
        © {new Date().getFullYear()} Monastery360. Built with love for cultural
        heritage.
      </div>
    </footer>
  );
}
