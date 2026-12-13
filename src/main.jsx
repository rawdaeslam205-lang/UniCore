import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './react-shell.css';

const templates = import.meta.glob('./legacy/Pages/*.html', { eager: true, query: '?raw', import: 'default' });
const pageScripts = {
  'login.html': ['login.js'],
  'signup.html': ['signup.js'],
  'staff-signup.html': ['staff-signup.js'],
  'forgetpass.html': ['forgetpass.js'],
  'createpass.html': ['createpass.js'],
  'dashboard.html': ['dashboard.js'],
  'admin-dashboard.html': ['admin-dashboard.js'],
  'college-guide.html': ['college-guide.js', 'user-profile.js'],
  'doctors&tas.html': ['script.js', 'user-profile.js'],
  'home.html': ['main.js', 'user-profile.js'],
  'exams.html': ['exams.js', 'user-profile.js'],
  'schedule.html': ['schedule-runtime.js', 'user-profile.js']
};

function getPageName(pathname) {
  const last = decodeURIComponent(pathname.split('/').filter(Boolean).pop() || 'login.html');
  if (last.toLowerCase() === 'index.html') return 'login.html';
  return last.toLowerCase();
}

function App() {
  const [locationKey, setLocationKey] = useState(() => window.location.pathname + window.location.search + window.location.hash);
  const pageName = getPageName(window.location.pathname);
  const entry = Object.entries(templates).find(([key]) => key.split('/').pop().toLowerCase() === pageName);
  const html = entry?.[1];

  useEffect(() => {
    const onPop = () => setLocationKey(window.location.pathname + window.location.search + window.location.hash);
    window.addEventListener('popstate', onPop);
    const onClick = (event) => {
      const anchor = event.target.closest('a[href]');
      if (!anchor) return;
      const raw = anchor.getAttribute('href');
      if (!raw || raw.startsWith('#') || /^(https?:|mailto:|tel:|javascript:)/i.test(raw) || anchor.target === '_blank') return;
      const target = new URL(raw, window.location.href);
      if (target.origin !== window.location.origin) return;
      if (/\.(html?)$/i.test(target.pathname) || target.pathname === '/') {
        event.preventDefault();
        window.history.pushState({}, '', target.pathname + target.search + target.hash);
        setLocationKey(target.pathname + target.search + target.hash);
        window.scrollTo(0, 0);
      }
    };
    document.addEventListener('click', onClick);
    return () => { window.removeEventListener('popstate', onPop); document.removeEventListener('click', onClick); };
  }, []);

  useLayoutEffect(() => {
    if (!html) return;
    const parsed = new DOMParser().parseFromString(html, 'text/html');
    document.title = parsed.title || 'UNICORE';
    document.documentElement.lang = parsed.documentElement.lang || 'en';

    // Reuse the original page stylesheets as-is. Only their URLs are made root-relative.
    const links = [...parsed.head.querySelectorAll('link[rel="stylesheet"]')];
    const wanted = links.map(link => {
      const href = link.getAttribute('href') || '';
      if (href.startsWith('http')) return href;
      const file = href.split('/').pop();
      return `/CSS/${file}`;
    });
    document.querySelectorAll('link[data-legacy-style="true"]').forEach(el => el.remove());
    wanted.forEach(href => {
      const link = document.createElement('link');
      link.rel = 'stylesheet'; link.href = href; link.dataset.legacyStyle = 'true';
      document.head.appendChild(link);
    });
    const fonts = [...parsed.head.querySelectorAll('link[href*="fonts.googleapis.com"]')];
    fonts.forEach(font => {
      if (![...document.head.querySelectorAll('link')].some(x => x.href === font.href)) {
        const copy = document.createElement('link'); copy.rel = 'stylesheet'; copy.href = font.href; copy.dataset.legacyStyle = 'true'; document.head.appendChild(copy);
      }
    });
    const bodyMarkup = parsed.body.innerHTML.replace(/<script[\s\S]*?<\/script>/gi, '');
    const root = document.getElementById('legacy-page');
    if (root) root.innerHTML = bodyMarkup;

    let active = true;
    const run = async () => {
      // Legacy scripts expect DOMContentLoaded. The page markup is now mounted, so replay it once.
      document.dispatchEvent(new Event('DOMContentLoaded'));
      const scripts = pageScripts[pageName] || [];
      for (const script of scripts) {
        if (!active) return;
        const source = script === 'schedule-runtime.js'
          ? '/src/schedule-runtime.js'
          : `/src/legacy/JS/${script}`;
        await new Promise(resolve => {
          const tag = document.createElement('script');
          tag.type = 'module';
          tag.src = `${source}?route=${Date.now()}-${Math.random().toString(36).slice(2)}`;
          tag.onload = () => resolve();
          tag.onerror = () => { console.error(`UNICORE page script failed (${script})`); resolve(); };
          document.body.appendChild(tag);
        });
      }
      // The old inline menu scripts are preserved behaviorally without inline-script execution.
      const menu = document.getElementById('menuBtn');
      const nav = document.getElementById('navLinks');
      if (menu && nav && !menu.dataset.reactBound) {
        menu.dataset.reactBound = 'true';
        menu.addEventListener('click', () => nav.classList.toggle('open'));
      }
    };
    run();
    return () => { active = false; };
  }, [locationKey, html, pageName]);

  if (!html) return <main className="route-error"><h1>Page not found</h1><p>This page is not included in the UNICORE project.</p><a href="/Pages/login.html">Return to login</a></main>;
  return <div id="legacy-page" />;
}

createRoot(document.getElementById('root')).render(<App />);
