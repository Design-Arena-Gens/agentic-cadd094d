import './globals.css';

export const metadata = {
  title: 'Modern Realty',
  description: 'Minimal real estate listings and property details'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <a className="brand" href="/">Modern Realty</a>
            <nav className="nav">
              <a href="/listings">Listings</a>
              <a href="/contact">Contact</a>
            </nav>
          </div>
        </header>
        <main className="main-content container">{children}</main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <p>? {new Date().getFullYear()} Modern Realty. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
