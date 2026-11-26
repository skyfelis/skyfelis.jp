import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const sites = [
  { domain: 'me.skyfelis.jp', title: 'ポートフォリオ' },
  { domain: 'cats.skyfelis.jp', title: '深瀬みおり公式サイト' },
  { domain: 'blog.skyfelis.jp', title: 'ブログ' },
];

function Portal() {
  return (
    <>
      <header>
        <div className="wrap brand"><img src="/paw.svg" alt="" />skyfelis.jp</div>
      </header>
      <main className="hero">
        <img className="photo" src="/portal-cat.jpg" alt="" width="1600" height="900" />
        <div className="wrap content">
          <h1>川島 雅結（@skyfelis）のサイト</h1>
          <nav aria-label="skyfelis.jp のサイト">
            <ul>
              {sites.map(({ domain, title }) => (
                <li key={domain}>
                  <a href={`https://${domain}/`}>
                    <span className="name">{title}</span>
                    <span className="domain">{domain}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<Portal />);
