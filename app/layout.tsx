import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'CapitalFlow ERP ? Passive Income OS',
  description: 'Cyber-terminal income strategist that generates assets, plans, and projections.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="header">
            <div>
              <div className="brand">CAPITALFLOW ERP ? Passive Income OS</div>
              <div style={{ color: 'var(--muted)', fontSize: 12 }}>Cyber-terminal strategist ? Generate content, plans, projections</div>
            </div>
            <div style={{ color: 'var(--muted)', fontSize: 12 }}>v1.0</div>
          </header>
          {children}
          <div className="footer">No financial advice. For educational use. Deployable on Vercel.</div>
        </div>
      </body>
    </html>
  );
}
