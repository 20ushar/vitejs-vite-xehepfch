import { useState, useEffect, useRef } from "react";

// ── Palette & Design Tokens ────────────────────────────────────────────────
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ink:    #0f1117;
    --ink-2:  #2c303b;
    --ink-3:  #5a5f72;
    --cream:  #faf9f6;
    --white:  #ffffff;
    --teal:   #0d7b6b;
    --teal-l: #e6f4f1;
    --teal-d: #085c50;
    --gold:   #c8973a;
    --gold-l: #fdf3e3;
    --border: #e2e0da;
    --shadow: 0 2px 16px rgba(15,17,23,0.08);
    --shadow-l: 0 1px 4px rgba(15,17,23,0.06);
    --r: 10px;
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--cream);
    color: var(--ink);
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  h1,h2,h3,h4 { font-family: 'Playfair Display', serif; line-height: 1.25; }

  /* ── NAVBAR ──────────────────────────────────────────────────────────── */
  .nav {
    position: sticky; top: 0; z-index: 100;
    background: rgba(250,249,246,0.92);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
    padding: 0 5%;
    display: flex; align-items: center; justify-content: space-between;
    height: 64px;
  }
  .nav-brand {
    font-family: 'Playfair Display', serif;
    font-size: 1.35rem; font-weight: 700;
    color: var(--ink); text-decoration: none; letter-spacing: -0.02em;
  }
  .nav-brand span { color: var(--teal); }
  .nav-links { display: flex; gap: 2rem; list-style: none; }
  .nav-links a {
    font-size: 0.88rem; font-weight: 500; color: var(--ink-2);
    text-decoration: none; letter-spacing: 0.01em;
    transition: color .2s;
  }
  .nav-links a:hover, .nav-links a.active { color: var(--teal); }
  .nav-cta {
    background: var(--teal); color: var(--white);
    border: none; padding: 9px 20px; border-radius: 6px;
    font-family: 'DM Sans', sans-serif; font-size: 0.88rem; font-weight: 600;
    cursor: pointer; transition: background .2s;
  }
  .nav-cta:hover { background: var(--teal-d); }
  .hamburger { display: none; background: none; border: none; cursor: pointer; flex-direction: column; gap: 5px; }
  .hamburger span { display: block; width: 24px; height: 2px; background: var(--ink); border-radius: 2px; transition: .3s; }

  /* ── BUTTONS ─────────────────────────────────────────────────────────── */
  .btn-primary {
    background: var(--teal); color: var(--white);
    border: none; padding: 12px 28px; border-radius: var(--r);
    font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 0.9rem;
    cursor: pointer; transition: background .2s, transform .15s;
    display: inline-flex; align-items: center; gap: 8px;
  }
  .btn-primary:hover { background: var(--teal-d); transform: translateY(-1px); }
  .btn-outline {
    background: transparent; color: var(--teal);
    border: 1.5px solid var(--teal); padding: 11px 26px; border-radius: var(--r);
    font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 0.9rem;
    cursor: pointer; transition: all .2s;
    display: inline-flex; align-items: center; gap: 8px;
  }
  .btn-outline:hover { background: var(--teal-l); }

  /* ── HERO ────────────────────────────────────────────────────────────── */
  .hero {
    min-height: 88vh; display: flex; align-items: center;
    padding: 80px 5% 60px;
    background: linear-gradient(135deg, #f0f8f6 0%, #faf9f6 60%, #fdf3e3 100%);
    position: relative; overflow: hidden;
  }
  .hero::before {
    content: ''; position: absolute; top: -120px; right: -80px;
    width: 600px; height: 600px; border-radius: 50%;
    background: radial-gradient(circle, rgba(13,123,107,0.08) 0%, transparent 70%);
    pointer-events: none;
  }
  .hero-inner { max-width: 1200px; margin: 0 auto; width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
  .hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--teal-l); color: var(--teal);
    font-size: 0.78rem; font-weight: 600; padding: 5px 12px; border-radius: 100px;
    margin-bottom: 20px; letter-spacing: 0.04em; text-transform: uppercase;
  }
  .hero-badge::before { content: '●'; font-size: 0.5rem; }
  .hero h1 { font-size: clamp(2.2rem, 4vw, 3.4rem); color: var(--ink); margin-bottom: 18px; }
  .hero h1 em { font-style: normal; color: var(--teal); }
  .hero p { font-size: 1.05rem; color: var(--ink-3); max-width: 460px; margin-bottom: 36px; }
  .hero-actions { display: flex; gap: 14px; flex-wrap: wrap; }
  .hero-stats { display: flex; gap: 32px; margin-top: 48px; }
  .hero-stat { }
  .hero-stat strong { display: block; font-size: 1.7rem; font-family: 'Playfair Display',serif; color: var(--ink); }
  .hero-stat span { font-size: 0.82rem; color: var(--ink-3); }
  .hero-visual {
    background: var(--white); border-radius: 20px; padding: 28px;
    box-shadow: var(--shadow); border: 1px solid var(--border); position: relative;
  }
  .prop-card-preview {
    border: 1px solid var(--border); border-radius: var(--r); overflow: hidden; margin-bottom: 14px;
  }
  .prop-card-img {
    height: 160px; background: linear-gradient(135deg, #d0ebe5, #b8dbd5);
    display: flex; align-items: center; justify-content: center; position: relative;
  }
  .prop-card-img .badge {
    position: absolute; top: 10px; left: 10px;
    background: var(--teal); color: white; font-size: 0.72rem; font-weight: 700;
    padding: 4px 10px; border-radius: 100px; letter-spacing: 0.03em;
  }
  .prop-card-body { padding: 14px 16px; }
  .prop-card-body h4 { font-size: 0.95rem; margin-bottom: 4px; }
  .prop-card-body p { font-size: 0.82rem; color: var(--ink-3); }
  .prop-card-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 10px; border-top: 1px solid var(--border); margin-top: 10px; }
  .prop-card-footer .price { font-weight: 700; color: var(--teal); font-size: 1rem; }
  .prop-mini-list { display: flex; flex-direction: column; gap: 8px; }
  .prop-mini { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: var(--cream); border-radius: 8px; border: 1px solid var(--border); }
  .prop-mini-left { font-size: 0.82rem; font-weight: 500; }
  .prop-mini-right { font-size: 0.78rem; color: var(--teal); font-weight: 600; }
  .verified-tick { display: inline-flex; align-items: center; gap: 4px; font-size: 0.72rem; font-weight: 600; color: var(--teal); background: var(--teal-l); padding: 2px 8px; border-radius: 100px; }

  /* ── SECTION COMMONS ─────────────────────────────────────────────────── */
  .section { padding: 80px 5%; }
  .section-inner { max-width: 1200px; margin: 0 auto; }
  .section-label {
    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--teal); margin-bottom: 12px;
  }
  .section-title { font-size: clamp(1.8rem, 3vw, 2.6rem); color: var(--ink); margin-bottom: 14px; }
  .section-sub { font-size: 1rem; color: var(--ink-3); max-width: 540px; }
  .section-header { margin-bottom: 52px; }
  .section-header.center { text-align: center; }
  .section-header.center .section-sub { margin: 0 auto; }

  /* ── FEATURES ────────────────────────────────────────────────────────── */
  .features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .feature-card {
    background: var(--white); border: 1px solid var(--border); border-radius: 14px;
    padding: 28px; transition: box-shadow .2s, transform .2s;
  }
  .feature-card:hover { box-shadow: var(--shadow); transform: translateY(-3px); }
  .feature-icon {
    width: 48px; height: 48px; border-radius: 12px;
    background: var(--teal-l); display: flex; align-items: center; justify-content: center;
    font-size: 1.3rem; margin-bottom: 18px;
  }
  .feature-card h3 { font-size: 1.05rem; margin-bottom: 8px; }
  .feature-card p { font-size: 0.88rem; color: var(--ink-3); line-height: 1.65; }

  /* ── LISTINGS PREVIEW ────────────────────────────────────────────────── */
  .listings-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .listing-card {
    background: var(--white); border: 1px solid var(--border); border-radius: 14px;
    overflow: hidden; transition: box-shadow .2s, transform .2s;
  }
  .listing-card:hover { box-shadow: var(--shadow); transform: translateY(-3px); }
  .listing-img {
    height: 180px; position: relative;
    display: flex; align-items: center; justify-content: center; font-size: 2.5rem;
  }
  .listing-img .avail-badge {
    position: absolute; top: 12px; right: 12px;
    font-size: 0.7rem; font-weight: 700; padding: 4px 10px; border-radius: 100px;
  }
  .avail-available { background: #d1fae5; color: #065f46; }
  .avail-soon { background: #fef3c7; color: #92400e; }
  .avail-booked { background: #fee2e2; color: #991b1b; }
  .listing-body { padding: 18px; }
  .listing-body h3 { font-size: 1rem; margin-bottom: 4px; }
  .listing-body .location { font-size: 0.82rem; color: var(--ink-3); margin-bottom: 14px; display: flex; align-items: center; gap: 4px; }
  .listing-meta { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 14px; }
  .listing-tag { font-size: 0.75rem; background: var(--cream); border: 1px solid var(--border); padding: 3px 10px; border-radius: 100px; color: var(--ink-2); }
  .listing-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 14px; border-top: 1px solid var(--border); }
  .listing-price { font-weight: 700; font-size: 1.05rem; color: var(--teal); }
  .listing-price span { font-weight: 400; font-size: 0.78rem; color: var(--ink-3); }

  /* ── TESTIMONIALS ────────────────────────────────────────────────────── */
  .testi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .testi-card {
    background: var(--white); border: 1px solid var(--border); border-radius: 14px; padding: 28px;
  }
  .testi-stars { color: var(--gold); font-size: 0.9rem; margin-bottom: 14px; }
  .testi-text { font-size: 0.9rem; color: var(--ink-2); line-height: 1.7; margin-bottom: 20px; font-style: italic; }
  .testi-author { display: flex; align-items: center; gap: 12px; }
  .testi-avatar { width: 40px; height: 40px; border-radius: 50%; background: var(--teal-l); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.9rem; color: var(--teal); }
  .testi-name { font-size: 0.88rem; font-weight: 600; }
  .testi-role { font-size: 0.78rem; color: var(--ink-3); }

  /* ── FAQ ─────────────────────────────────────────────────────────────── */
  .faq-list { max-width: 700px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px; }
  .faq-item { background: var(--white); border: 1px solid var(--border); border-radius: var(--r); overflow: hidden; }
  .faq-q { display: flex; justify-content: space-between; align-items: center; padding: 18px 20px; cursor: pointer; font-weight: 500; font-size: 0.95rem; }
  .faq-q .arrow { transition: transform .3s; font-size: 0.8rem; color: var(--ink-3); }
  .faq-q .arrow.open { transform: rotate(180deg); }
  .faq-a { padding: 0 20px; max-height: 0; overflow: hidden; transition: max-height .3s, padding .3s; font-size: 0.88rem; color: var(--ink-3); line-height: 1.7; }
  .faq-a.open { max-height: 200px; padding: 0 20px 18px; }

  /* ── CTA BAND ────────────────────────────────────────────────────────── */
  .cta-band {
    background: var(--teal); padding: 72px 5%;
    text-align: center; position: relative; overflow: hidden;
  }
  .cta-band::before {
    content: ''; position: absolute; top: -100px; left: -100px;
    width: 400px; height: 400px; border-radius: 50%;
    background: rgba(255,255,255,0.05); pointer-events: none;
  }
  .cta-band h2 { font-family: 'Playfair Display',serif; font-size: clamp(1.8rem,3vw,2.8rem); color: white; margin-bottom: 14px; }
  .cta-band p { color: rgba(255,255,255,0.8); font-size: 1rem; margin-bottom: 32px; }
  .cta-band-actions { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
  .btn-white { background: white; color: var(--teal); border: none; padding: 12px 28px; border-radius: var(--r); font-family: 'DM Sans',sans-serif; font-weight: 700; font-size: 0.9rem; cursor: pointer; transition: all .2s; }
  .btn-white:hover { background: var(--cream); }
  .btn-white-outline { background: transparent; color: white; border: 1.5px solid rgba(255,255,255,0.6); padding: 11px 26px; border-radius: var(--r); font-family: 'DM Sans',sans-serif; font-weight: 600; font-size: 0.9rem; cursor: pointer; transition: all .2s; }
  .btn-white-outline:hover { background: rgba(255,255,255,0.1); }

  /* ── ABOUT PAGE ──────────────────────────────────────────────────────── */
  .about-hero { padding: 80px 5% 60px; background: linear-gradient(135deg, #f0f8f6 0%, #faf9f6 100%); text-align: center; }
  .about-hero h1 { font-size: clamp(2rem,4vw,3.2rem); margin-bottom: 16px; }
  .about-hero p { font-size: 1.05rem; color: var(--ink-3); max-width: 580px; margin: 0 auto; }
  .mission-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; }
  .mission-text h2 { font-size: clamp(1.6rem,3vw,2.2rem); margin-bottom: 16px; }
  .mission-text p { font-size: 0.95rem; color: var(--ink-3); line-height: 1.8; margin-bottom: 14px; }
  .mission-pillars { display: flex; flex-direction: column; gap: 14px; }
  .mission-pillar { display: flex; align-items: flex-start; gap: 14px; background: var(--white); border: 1px solid var(--border); border-radius: var(--r); padding: 16px 18px; }
  .pillar-icon { width: 36px; height: 36px; border-radius: 8px; background: var(--teal-l); display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 1rem; }
  .pillar-text h4 { font-size: 0.9rem; font-family: 'DM Sans',sans-serif; font-weight: 600; margin-bottom: 3px; }
  .pillar-text p { font-size: 0.82rem; color: var(--ink-3); }
  .founder-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px; max-width: 700px; margin: 0 auto; }
  .founder-card { background: var(--white); border: 1px solid var(--border); border-radius: 16px; padding: 32px 24px; text-align: center; transition: box-shadow .2s, transform .2s; }
  .founder-card:hover { box-shadow: var(--shadow); transform: translateY(-3px); }
  .founder-avatar { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, var(--teal-l), var(--gold-l)); display: flex; align-items: center; justify-content: center; font-family: 'Playfair Display',serif; font-size: 1.8rem; font-weight: 700; color: var(--teal); margin: 0 auto 16px; border: 3px solid var(--border); }
  .founder-name { font-size: 1.15rem; font-family: 'Playfair Display',serif; margin-bottom: 4px; }
  .founder-role { font-size: 0.78rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: var(--teal); margin-bottom: 12px; }
  .founder-bio { font-size: 0.85rem; color: var(--ink-3); line-height: 1.65; margin-bottom: 18px; }
  .founder-links { display: flex; justify-content: center; gap: 10px; }
  .founder-link { width: 32px; height: 32px; border-radius: 8px; background: var(--cream); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: var(--ink-3); cursor: pointer; transition: all .2s; text-decoration: none; }
  .founder-link:hover { background: var(--teal-l); color: var(--teal); border-color: var(--teal); }

  /* ── WHY CHOOSE US ───────────────────────────────────────────────────── */
  .why-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; }
  .why-card { background: var(--white); border: 1px solid var(--border); border-radius: 14px; padding: 24px 16px; text-align: center; }
  .why-icon { font-size: 1.8rem; margin-bottom: 12px; }
  .why-card h4 { font-size: 0.88rem; font-family: 'DM Sans',sans-serif; font-weight: 600; margin-bottom: 6px; }
  .why-card p { font-size: 0.78rem; color: var(--ink-3); line-height: 1.6; }

  /* ── CONTACT PAGE ────────────────────────────────────────────────────── */
  .contact-grid { display: grid; grid-template-columns: 1fr 1.4fr; gap: 56px; align-items: start; }
  .contact-info h2 { font-size: clamp(1.6rem,3vw,2.2rem); margin-bottom: 16px; }
  .contact-info p { font-size: 0.95rem; color: var(--ink-3); margin-bottom: 32px; }
  .contact-details { display: flex; flex-direction: column; gap: 16px; }
  .contact-detail { display: flex; align-items: flex-start; gap: 14px; }
  .contact-detail-icon { width: 40px; height: 40px; border-radius: 10px; background: var(--teal-l); display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 1.1rem; }
  .contact-detail-text h4 { font-size: 0.85rem; font-family: 'DM Sans',sans-serif; font-weight: 600; margin-bottom: 2px; }
  .contact-detail-text p { font-size: 0.83rem; color: var(--ink-3); }
  .contact-form { background: var(--white); border: 1px solid var(--border); border-radius: 16px; padding: 36px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 18px; }
  .form-group label { font-size: 0.82rem; font-weight: 600; color: var(--ink-2); }
  .form-group input, .form-group select, .form-group textarea {
    padding: 11px 14px; border: 1.5px solid var(--border); border-radius: 8px;
    font-family: 'DM Sans',sans-serif; font-size: 0.9rem; color: var(--ink);
    background: var(--cream); transition: border-color .2s;
    outline: none;
  }
  .form-group input:focus, .form-group textarea:focus, .form-group select:focus { border-color: var(--teal); background: var(--white); }
  .form-group textarea { resize: vertical; min-height: 120px; }
  .map-placeholder { height: 200px; background: linear-gradient(135deg, #d0ebe5, #e6f4f1); border-radius: 12px; display: flex; align-items: center; justify-content: center; border: 1px solid var(--border); margin-top: 24px; font-size: 0.85rem; color: var(--ink-3); flex-direction: column; gap: 8px; }

  /* ── LISTINGS PAGE ───────────────────────────────────────────────────── */
  .listings-header { padding: 48px 5% 32px; background: linear-gradient(135deg, #f0f8f6 0%, #faf9f6 100%); }
  .listings-header h1 { font-size: clamp(1.8rem,3vw,2.6rem); margin-bottom: 8px; }
  .listings-header p { color: var(--ink-3); font-size: 0.95rem; }
  .filters-bar { display: flex; gap: 12px; margin-top: 28px; flex-wrap: wrap; }
  .filter-chip { padding: 8px 16px; border-radius: 100px; border: 1.5px solid var(--border); background: var(--white); font-size: 0.82rem; font-weight: 500; cursor: pointer; transition: all .2s; }
  .filter-chip:hover, .filter-chip.active { background: var(--teal); color: white; border-color: var(--teal); }
  .listings-full-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }

  /* ── LOGIN PAGE ──────────────────────────────────────────────────────── */
  .auth-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #f0f8f6 0%, #faf9f6 100%); padding: 40px 20px; }
  .auth-card { background: var(--white); border: 1px solid var(--border); border-radius: 20px; padding: 48px 40px; width: 100%; max-width: 420px; box-shadow: var(--shadow); }
  .auth-logo { text-align: center; margin-bottom: 32px; }
  .auth-logo a { font-family: 'Playfair Display',serif; font-size: 1.5rem; font-weight: 700; color: var(--ink); text-decoration: none; }
  .auth-logo a span { color: var(--teal); }
  .auth-tabs { display: flex; background: var(--cream); border-radius: 8px; padding: 4px; margin-bottom: 28px; }
  .auth-tab { flex: 1; padding: 9px; text-align: center; font-size: 0.88rem; font-weight: 600; border-radius: 6px; cursor: pointer; transition: all .2s; }
  .auth-tab.active { background: var(--white); color: var(--teal); box-shadow: var(--shadow-l); }
  .auth-tab:not(.active) { color: var(--ink-3); }
  .auth-divider { text-align: center; font-size: 0.78rem; color: var(--ink-3); margin: 16px 0; position: relative; }
  .auth-divider::before, .auth-divider::after { content: ''; position: absolute; top: 50%; width: 38%; height: 1px; background: var(--border); }
  .auth-divider::before { left: 0; } .auth-divider::after { right: 0; }
  .auth-footer { text-align: center; font-size: 0.82rem; color: var(--ink-3); margin-top: 20px; }
  .auth-footer a { color: var(--teal); font-weight: 600; text-decoration: none; }

  /* ── FOOTER ──────────────────────────────────────────────────────────── */
  .footer { background: var(--ink); color: rgba(255,255,255,0.75); padding: 60px 5% 32px; }
  .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; max-width: 1200px; margin: 0 auto; padding-bottom: 40px; border-bottom: 1px solid rgba(255,255,255,0.1); }
  .footer-brand a { font-family: 'Playfair Display',serif; font-size: 1.3rem; font-weight: 700; color: white; text-decoration: none; }
  .footer-brand a span { color: #4ecdb4; }
  .footer-brand p { font-size: 0.85rem; margin-top: 10px; line-height: 1.7; color: rgba(255,255,255,0.55); max-width: 280px; }
  .footer-social { display: flex; gap: 10px; margin-top: 20px; }
  .social-btn { width: 36px; height: 36px; border-radius: 8px; background: rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: center; font-size: 0.85rem; color: rgba(255,255,255,0.6); cursor: pointer; transition: all .2s; border: 1px solid rgba(255,255,255,0.1); }
  .social-btn:hover { background: var(--teal); color: white; border-color: var(--teal); }
  .footer-col h4 { font-family: 'DM Sans',sans-serif; font-size: 0.82rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: rgba(255,255,255,0.4); margin-bottom: 16px; }
  .footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 10px; }
  .footer-col ul li a { font-size: 0.88rem; color: rgba(255,255,255,0.65); text-decoration: none; transition: color .2s; }
  .footer-col ul li a:hover { color: #4ecdb4; }
  .footer-bottom { max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; padding-top: 28px; font-size: 0.8rem; color: rgba(255,255,255,0.35); flex-wrap: wrap; gap: 12px; }

  /* ── TOAST ───────────────────────────────────────────────────────────── */
  .toast-container { position: fixed; bottom: 28px; right: 28px; z-index: 9999; display: flex; flex-direction: column; gap: 10px; }
  .toast { background: var(--ink); color: white; padding: 14px 20px; border-radius: 10px; font-size: 0.88rem; display: flex; align-items: center; gap: 10px; box-shadow: 0 8px 24px rgba(0,0,0,0.2); animation: slideUp .3s ease; max-width: 320px; }
  .toast.success { border-left: 3px solid #4ecdb4; }
  .toast.error { border-left: 3px solid #f87171; }
  @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

  /* ── SKELETON ────────────────────────────────────────────────────────── */
  .skeleton { background: linear-gradient(90deg, var(--border) 25%, #eee9e0 50%, var(--border) 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; border-radius: 6px; }
  @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }

  /* ── RESPONSIVE ──────────────────────────────────────────────────────── */
  @media (max-width: 900px) {
    .hero-inner { grid-template-columns: 1fr; }
    .hero-visual { display: none; }
    .features-grid, .listings-grid, .listings-full-grid, .testi-grid { grid-template-columns: 1fr 1fr; }
    .why-grid { grid-template-columns: repeat(3, 1fr); }
    .footer-grid { grid-template-columns: 1fr 1fr; }
    .mission-grid, .contact-grid { grid-template-columns: 1fr; }
    .founder-grid { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 600px) {
    .nav-links, .nav-cta { display: none; }
    .hamburger { display: flex; }
    .features-grid, .listings-grid, .listings-full-grid, .testi-grid, .why-grid { grid-template-columns: 1fr; }
    .footer-grid { grid-template-columns: 1fr; }
    .form-row { grid-template-columns: 1fr; }
    .founder-grid { grid-template-columns: 1fr; }
    .hero-stats { flex-wrap: wrap; gap: 20px; }
    .auth-card { padding: 32px 24px; }
  }
`;

// ── Data ───────────────────────────────────────────────────────────────────
const LISTINGS = [
  { id: 1, title: "3 BHK Premium Flat", location: "Baner, Pune", price: "₹28,000", period: "/mo", beds: "3 BHK", bath: "2 Bath", area: "1,400 sqft", avail: "available", color: "#d0ebe5", emoji: "🏢" },
  { id: 2, title: "Cozy 1 BHK Studio", location: "Koramangala, Bangalore", price: "₹16,500", period: "/mo", beds: "1 BHK", bath: "1 Bath", area: "620 sqft", avail: "soon", color: "#fde8c8", emoji: "🏠" },
  { id: 3, title: "2 BHK Garden View", location: "Andheri West, Mumbai", price: "₹38,000", period: "/mo", beds: "2 BHK", bath: "2 Bath", area: "980 sqft", avail: "available", color: "#e0d4f5", emoji: "🌿" },
  { id: 4, title: "Penthouse Suite", location: "Jubilee Hills, Hyderabad", price: "₹55,000", period: "/mo", beds: "4 BHK", bath: "3 Bath", area: "2,200 sqft", avail: "booked", color: "#fad4d4", emoji: "🏰" },
  { id: 5, title: "2 BHK Builder Floor", location: "Sector 49, Gurgaon", price: "₹24,000", period: "/mo", beds: "2 BHK", bath: "2 Bath", area: "1,050 sqft", avail: "available", color: "#d4eaf8", emoji: "🏗️" },
  { id: 6, title: "Independent Villa", location: "Whitefield, Bangalore", price: "₹62,000", period: "/mo", beds: "4 BHK", bath: "4 Bath", area: "3,100 sqft", avail: "soon", color: "#d4f5e5", emoji: "🏡" },
];

const FEATURES = [
  { icon: "✅", title: "Verified Listings", desc: "Every property goes through our 3-step verification process — photos, documents, owner details." },
  { icon: "⚡", title: "Faster Response", desc: "Connect directly with owners. No middlemen, no delays. Inquiries get responses within hours." },
  { icon: "💬", title: "Direct Communication", desc: "Message or call owners directly from your dashboard, with full conversation history." },
  { icon: "📍", title: "Hyperlocal Focus", desc: "Drill down to your exact neighbourhood. Filter by street, locality, and micro-market." },
  { icon: "📅", title: "Visit Scheduling", desc: "Book property visits with a single tap and get instant confirmation from owners." },
  { icon: "🔒", title: "Secure & Private", desc: "Your contact details stay private until you choose to share them with a specific owner." },
];

const TESTIMONIALS = [
  { text: "Found my dream 2 BHK in Baner within 3 days. The verification badge gave me confidence that what I was seeing was real. Absolutely no bait-and-switch.", author: "Priya S.", role: "Tenant, Pune", initials: "PS", stars: 5 },
  { text: "As an owner, TenanTOwner has completely replaced my dependency on brokers. I listed my property and got genuine inquiries within 48 hours.", author: "Rajesh M.", role: "Property Owner, Bangalore", initials: "RM", stars: 5 },
  { text: "The hyperlocal filters are a game changer. I could shortlist only properties within 2 km of my office. Saved so much time during my search.", author: "Ananya K.", role: "Tenant, Mumbai", initials: "AK", stars: 5 },
];

const FAQS = [
  { q: "How does TenanTOwner verify listings?", a: "Each listing goes through a 3-step process: owner ID check, physical property inspection, and document verification. Verified listings are marked with a green badge." },
  { q: "Is it free to browse properties?", a: "Yes, browsing and sending inquiries is completely free for tenants. Property owners have a simple paid listing plan with no hidden fees." },
  { q: "How do I schedule a property visit?", a: "Click the 'Schedule Visit' button on any listing. Pick a time slot and the owner gets notified instantly. You'll receive a confirmation with the owner's contact." },
  { q: "Can I list my property on TenanTOwner?", a: "Absolutely. Sign up as an owner, submit your property details, go through our verification process, and you're live within 24–48 hours." },
  { q: "What cities are currently supported?", a: "We currently operate in Pune, Bangalore, Mumbai, Hyderabad, Gurgaon, and Delhi-NCR. More cities are coming soon." },
];

const WHY_US = [
  { icon: "✅", title: "Verified Listings", desc: "No fake properties, ever" },
  { icon: "⚡", title: "Faster Response", desc: "Hours, not days" },
  { icon: "💬", title: "Direct Chat", desc: "Owner to tenant" },
  { icon: "📍", title: "Hyperlocal", desc: "Your exact area" },
  { icon: "😊", title: "Simple UX", desc: "Zero learning curve" },
];

// ── Toast System ───────────────────────────────────────────────────────────
function useToast() {
  const [toasts, setToasts] = useState([]);
  const add = (msg, type = "success") => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  };
  return { toasts, add };
}

// ── Skeleton ───────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
      <div className="skeleton" style={{ height: 180 }} />
      <div style={{ padding: 18 }}>
        <div className="skeleton" style={{ height: 18, width: "70%", marginBottom: 8 }} />
        <div className="skeleton" style={{ height: 14, width: "45%", marginBottom: 16 }} />
        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          {[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 24, width: 60, borderRadius: 100 }} />)}
        </div>
        <div className="skeleton" style={{ height: 1, marginBottom: 14 }} />
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div className="skeleton" style={{ height: 20, width: 80 }} />
          <div className="skeleton" style={{ height: 32, width: 100, borderRadius: 8 }} />
        </div>
      </div>
    </div>
  );
}

// ── Listing Card ───────────────────────────────────────────────────────────
function ListingCard({ l, onInquire }) {
  const availLabel = { available: "Available", soon: "Available Soon", booked: "Booked" };
  const availClass = { available: "avail-available", soon: "avail-soon", booked: "avail-booked" };
  return (
    <div className="listing-card">
      <div className="listing-img" style={{ background: `linear-gradient(135deg, ${l.color}, ${l.color}aa)` }}>
        <span style={{ fontSize: "3rem" }}>{l.emoji}</span>
        <span className={`avail-badge ${availClass[l.avail]}`}>{availLabel[l.avail]}</span>
      </div>
      <div className="listing-body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
          <h3>{l.title}</h3>
          <span className="verified-tick">✓ Verified</span>
        </div>
        <p className="location">📍 {l.location}</p>
        <div className="listing-meta">
          <span className="listing-tag">🛏 {l.beds}</span>
          <span className="listing-tag">🚿 {l.bath}</span>
          <span className="listing-tag">📐 {l.area}</span>
        </div>
        <div className="listing-footer">
          <div className="listing-price">{l.price}<span>{l.period}</span></div>
          <button className="btn-primary" style={{ padding: "8px 16px", fontSize: "0.8rem" }} onClick={() => onInquire(l.title)}>
            Inquire
          </button>
        </div>
      </div>
    </div>
  );
}

// ── FAQ Item ───────────────────────────────────────────────────────────────
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <div className="faq-q" onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <span className={`arrow ${open ? "open" : ""}`}>▼</span>
      </div>
      <div className={`faq-a ${open ? "open" : ""}`}>{a}</div>
    </div>
  );
}

// ── Navbar ─────────────────────────────────────────────────────────────────
function Navbar({ page, setPage }) {
  const links = ["Home", "Listings", "About", "Contact", "Login"];
  return (
    <nav className="nav">
      <a className="nav-brand" href="#" onClick={e => { e.preventDefault(); setPage("home"); }}>
        Tenan<span>T</span>Owner
      </a>
      <ul className="nav-links">
        {links.map(l => (
          <li key={l}>
            <a href="#" className={page === l.toLowerCase() ? "active" : ""}
              onClick={e => { e.preventDefault(); setPage(l.toLowerCase()); }}>
              {l}
            </a>
          </li>
        ))}
      </ul>
      <button className="nav-cta" onClick={() => setPage("login")}>List Property</button>
      <button className="hamburger" onClick={() => setPage("login")}>
        <span /><span /><span />
      </button>
    </nav>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────
function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <a href="#" onClick={e => { e.preventDefault(); setPage("home"); }}>
            Tenan<span>T</span>Owner
          </a>
          <p>Verified Rental Inventory Made Simple. Connecting tenants and owners across India's top cities.</p>
          <div className="footer-social">
            {["𝕏", "in", "f", "ig"].map((s, i) => (
              <div key={i} className="social-btn">{s}</div>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            {["Home", "Listings", "About", "Contact"].map(l => (
              <li key={l}><a href="#" onClick={e => { e.preventDefault(); setPage(l.toLowerCase()); }}>{l}</a></li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>For Owners</h4>
          <ul>
            {["List Property", "Dashboard", "Pricing", "Verification Process"].map(l => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="#">📧 hello@tenantowner.in</a></li>
            <li><a href="#">📞 +91 98765 43210</a></li>
            <li><a href="#">📍 Pune, Maharashtra</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 TenanTOwner. All rights reserved.</span>
        <span style={{ display: "flex", gap: 20 }}>
          <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Privacy Policy</a>
          <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Terms of Use</a>
        </span>
      </div>
    </footer>
  );
}

// ── Home Page ──────────────────────────────────────────────────────────────
function HomePage({ setPage, toast }) {
  const [loading, setLoading] = useState(true);
  useEffect(() => { setTimeout(() => setLoading(false), 1200); }, []);
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <div>
            <div className="hero-badge">Verified Rental Platform</div>
            <h1>Find Your <em>Perfect</em> Rental,<br />Verified & Ready</h1>
            <p>TenanTOwner connects tenants directly with owners through verified listings — no brokers, no surprises, no wasted visits.</p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => setPage("listings")}>Browse Listings →</button>
              <button className="btn-outline" onClick={() => setPage("login")}>List Your Property</button>
            </div>
            <div className="hero-stats">
              <div className="hero-stat"><strong>4,200+</strong><span>Verified Properties</span></div>
              <div className="hero-stat"><strong>12k+</strong><span>Happy Tenants</span></div>
              <div className="hero-stat"><strong>6</strong><span>Cities</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="prop-card-preview">
              <div className="prop-card-img">
                <span style={{ fontSize: "3rem" }}>🏢</span>
                <span className="badge">✓ Verified</span>
              </div>
              <div className="prop-card-body">
                <h4>3 BHK Premium Flat — Baner, Pune</h4>
                <p>📍 Near Baner Gaon • 1,400 sqft</p>
                <div className="prop-card-footer">
                  <span className="price">₹28,000/mo</span>
                  <button className="btn-primary" style={{ padding: "7px 14px", fontSize: "0.8rem" }} onClick={() => toast("Inquiry sent to owner! 🎉")}>Inquire</button>
                </div>
              </div>
            </div>
            <div className="prop-mini-list">
              {[
                { name: "2 BHK · Koramangala", price: "₹16,500/mo" },
                { name: "Studio · Andheri", price: "₹12,000/mo" },
              ].map((p, i) => (
                <div key={i} className="prop-mini">
                  <div className="prop-mini-left">🏠 {p.name}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span className="verified-tick">✓ Verified</span>
                    <span className="prop-mini-right">{p.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section" style={{ background: "var(--white)" }}>
        <div className="section-inner">
          <div className="section-header">
            <div className="section-label">Why TenanTOwner</div>
            <h2 className="section-title">Everything a Renter Needs</h2>
            <p className="section-sub">Built for India's rental market — hyperlocal, verified, and refreshingly simple.</p>
          </div>
          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="section">
        <div className="section-inner">
          <div className="section-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
            <div>
              <div className="section-label">Featured Properties</div>
              <h2 className="section-title">Latest Verified Listings</h2>
            </div>
            <button className="btn-outline" onClick={() => setPage("listings")}>View All →</button>
          </div>
          <div className="listings-grid">
            {loading
              ? [1, 2, 3].map(i => <SkeletonCard key={i} />)
              : LISTINGS.slice(0, 3).map(l => <ListingCard key={l.id} l={l} onInquire={t => toast(`Inquiry sent for "${t}"! 🎉`)} />)
            }
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background: "var(--white)" }}>
        <div className="section-inner">
          <div className="section-header center">
            <div className="section-label">Testimonials</div>
            <h2 className="section-title">What Our Users Say</h2>
          </div>
          <div className="testi-grid">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testi-card">
                <div className="testi-stars">{"★".repeat(t.stars)}</div>
                <p className="testi-text">"{t.text}"</p>
                <div className="testi-author">
                  <div className="testi-avatar">{t.initials}</div>
                  <div>
                    <div className="testi-name">{t.author}</div>
                    <div className="testi-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="section-inner">
          <div className="section-header center">
            <div className="section-label">FAQ</div>
            <h2 className="section-title">Common Questions</h2>
          </div>
          <div className="faq-list">
            {FAQS.map((f, i) => <FaqItem key={i} {...f} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="cta-band">
        <h2>Looking for your next rental property?</h2>
        <p>Join thousands of tenants finding verified homes across India.</p>
        <div className="cta-band-actions">
          <button className="btn-white" onClick={() => setPage("listings")}>Browse Properties</button>
          <button className="btn-white-outline" onClick={() => setPage("contact")}>Contact Us</button>
        </div>
      </div>
    </>
  );
}

// ── Listings Page ──────────────────────────────────────────────────────────
function ListingsPage({ toast }) {
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const filters = ["All", "1 BHK", "2 BHK", "3 BHK", "4 BHK", "Available"];
  useEffect(() => { setTimeout(() => setLoading(false), 1000); }, []);
  const filtered = filter === "All" ? LISTINGS
    : filter === "Available" ? LISTINGS.filter(l => l.avail === "available")
    : LISTINGS.filter(l => l.beds.startsWith(filter));
  return (
    <>
      <div className="listings-header">
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h1>Verified Rental Listings</h1>
          <p>Browse {LISTINGS.length} verified properties across 6 cities. New listings added daily.</p>
          <div className="filters-bar">
            {filters.map(f => (
              <button key={f} className={`filter-chip ${filter === f ? "active" : ""}`} onClick={() => { setFilter(f); setLoading(true); setTimeout(() => setLoading(false), 600); }}>
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>
      <section className="section">
        <div className="section-inner">
          <div className="listings-full-grid">
            {loading
              ? [1,2,3,4,5,6].map(i => <SkeletonCard key={i} />)
              : filtered.map(l => <ListingCard key={l.id} l={l} onInquire={t => toast(`Inquiry sent for "${t}"! 🎉`)} />)
            }
            {!loading && filtered.length === 0 && (
              <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "60px 0", color: "var(--ink-3)" }}>
                <div style={{ fontSize: "3rem", marginBottom: 16 }}>🏚️</div>
                <h3>No listings match your filter</h3>
                <p style={{ marginTop: 8, fontSize: "0.9rem" }}>Try a different filter or check back soon for new properties.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

// ── About Page ─────────────────────────────────────────────────────────────
function AboutPage({ setPage }) {
  return (
    <>
      <div className="about-hero">
        <div className="section-label">About TenanTOwner</div>
        <h1>Reimagining How India Rents</h1>
        <p>We exist to eliminate the friction, fraud, and frustration in India's rental market — one verified listing at a time.</p>
      </div>

      {/* Mission */}
      <section className="section" style={{ background: "var(--white)" }}>
        <div className="section-inner">
          <div className="mission-grid">
            <div className="mission-text">
              <div className="section-label">Our Mission</div>
              <h2>Transparent Rentals, Faster Moves</h2>
              <p>India's rental market is broken. Tenants waste weekends on phantom listings. Owners deal with unqualified leads routed through expensive brokers. TenanTOwner fixes this by making the connection direct, verified, and fast.</p>
              <p>We believe every renter deserves to see a property exactly as it is, and every owner deserves a qualified tenant without paying a 1–2 month brokerage.</p>
            </div>
            <div className="mission-pillars">
              {[
                { icon: "🔍", title: "Transparent Listings", desc: "Verified photos, documents, and owner identity — before you step out." },
                { icon: "⚡", title: "Faster Discovery", desc: "Hyperlocal filters that cut search time from weeks to days." },
                { icon: "🤝", title: "Better Lead Management", desc: "Owners get qualified leads. Tenants get real responses." },
                { icon: "📍", title: "Hyperlocal Verified", desc: "We verify at the micro-market level — street by street." },
              ].map((p, i) => (
                <div key={i} className="mission-pillar">
                  <div className="pillar-icon">{p.icon}</div>
                  <div className="pillar-text">
                    <h4>{p.title}</h4>
                    <p>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="section">
        <div className="section-inner">
          <div className="section-header center">
            <div className="section-label">The Team</div>
            <h2 className="section-title">Meet the Founders</h2>
            <p className="section-sub">Built by people who faced the rental nightmare firsthand and decided to fix it.</p>
          </div>
          <div className="founder-grid">
            {[
              { name: "Tushar", role: "Co-Founder & CEO", initial: "T", bio: "Product strategist and proptech enthusiast with a background in real-estate operations. Tushar experienced the broken rental market first-hand and built TenanTOwner to solve it.", links: ["𝕏", "in", "✉"] },
              { name: "Sudhanshu", role: "Co-Founder & CTO", initial: "S", bio: "Full-stack engineer passionate about scaling marketplace products. Sudhanshu architects the verification systems and owner-tenant infrastructure powering TenanTOwner.", links: ["𝕏", "in", "✉"] },
            ].map((f, i) => (
              <div key={i} className="founder-card">
                <div className="founder-avatar">{f.initial}</div>
                <div className="founder-name">{f.name}</div>
                <div className="founder-role">{f.role}</div>
                <p className="founder-bio">{f.bio}</p>
                <div className="founder-links">
                  {f.links.map((l, j) => <a key={j} href="#" className="founder-link">{l}</a>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" style={{ background: "var(--white)" }}>
        <div className="section-inner">
          <div className="section-header center">
            <div className="section-label">Why Choose Us</div>
            <h2 className="section-title">The TenanTOwner Difference</h2>
          </div>
          <div className="why-grid">
            {WHY_US.map((w, i) => (
              <div key={i} className="why-card">
                <div className="why-icon">{w.icon}</div>
                <h4>{w.title}</h4>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="cta-band">
        <h2>Looking for your next rental property?</h2>
        <p>Start browsing verified properties in your city today.</p>
        <div className="cta-band-actions">
          <button className="btn-white" onClick={() => setPage("listings")}>Browse Properties</button>
          <button className="btn-white-outline" onClick={() => setPage("contact")}>Contact Us</button>
        </div>
      </div>
    </>
  );
}

// ── Contact Page ───────────────────────────────────────────────────────────
function ContactPage({ toast }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const submit = () => {
    if (!form.name || !form.email || !form.message) { toast("Please fill all required fields.", "error"); return; }
    toast("Message sent! We'll get back to you within 24 hours. ✉️");
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };
  return (
    <section className="section" style={{ minHeight: "80vh", paddingTop: 60 }}>
      <div className="section-inner">
        <div className="contact-grid">
          <div className="contact-info">
            <div className="section-label">Contact Us</div>
            <h2>Let's Talk Rentals</h2>
            <p>Have a question, feedback, or want to partner with us? Our team is here and responds fast.</p>
            <div className="contact-details">
              {[
                { icon: "📧", label: "Email", val: "hello@tenantowner.in" },
                { icon: "📞", label: "Phone", val: "+91 98765 43210" },
                { icon: "📍", label: "Office", val: "Baner, Pune, Maharashtra — 411045" },
                { icon: "🕐", label: "Hours", val: "Mon–Sat, 9 AM – 7 PM IST" },
              ].map((d, i) => (
                <div key={i} className="contact-detail">
                  <div className="contact-detail-icon">{d.icon}</div>
                  <div className="contact-detail-text">
                    <h4>{d.label}</h4>
                    <p>{d.val}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="map-placeholder">
              <span style={{ fontSize: "2rem" }}>🗺️</span>
              <span>Baner, Pune — Map Preview</span>
              <span style={{ fontSize: "0.75rem" }}>Interactive map integration coming soon</span>
            </div>
          </div>
          <div className="contact-form">
            <h3 style={{ fontSize: "1.2rem", marginBottom: 24 }}>Send a Message</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Name *</label>
                <input name="name" placeholder="Your full name" value={form.name} onChange={handle} />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handle} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input name="phone" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={handle} />
              </div>
              <div className="form-group">
                <label>Subject</label>
                <select name="subject" value={form.subject} onChange={handle}>
                  <option value="">Select topic</option>
                  <option>Property Inquiry</option>
                  <option>List My Property</option>
                  <option>Verification Help</option>
                  <option>General Feedback</option>
                  <option>Partnership</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Message *</label>
              <textarea name="message" placeholder="Write your message here..." value={form.message} onChange={handle} />
            </div>
            <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={submit}>
              Send Message →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Login Page ─────────────────────────────────────────────────────────────
function LoginPage({ toast }) {
  const [tab, setTab] = useState("login");
  const [role, setRole] = useState("tenant");
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const submit = () => {
    if (!form.email || !form.password) { toast("Please fill all fields.", "error"); return; }
    toast(tab === "login" ? "Welcome back to TenanTOwner! 🎉" : "Account created! Please verify your email. ✉️");
  };
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <a href="#">Tenan<span style={{ color: "var(--teal)" }}>T</span>Owner</a>
          <p style={{ fontSize: "0.82rem", color: "var(--ink-3)", marginTop: 6 }}>Verified Rental Inventory Made Simple</p>
        </div>
        <div className="auth-tabs">
          <div className={`auth-tab ${tab === "login" ? "active" : ""}`} onClick={() => setTab("login")}>Sign In</div>
          <div className={`auth-tab ${tab === "signup" ? "active" : ""}`} onClick={() => setTab("signup")}>Create Account</div>
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {["tenant", "owner"].map(r => (
            <button key={r} onClick={() => setRole(r)} style={{ flex: 1, padding: "9px", borderRadius: 8, border: role === r ? "1.5px solid var(--teal)" : "1.5px solid var(--border)", background: role === r ? "var(--teal-l)" : "transparent", color: role === r ? "var(--teal)" : "var(--ink-3)", fontFamily: "DM Sans, sans-serif", fontWeight: 600, fontSize: "0.85rem", cursor: "pointer", transition: "all .2s" }}>
              {r === "tenant" ? "🏠 Tenant" : "🔑 Owner"}
            </button>
          ))}
        </div>
        {tab === "signup" && (
          <div className="form-group">
            <label>Full Name</label>
            <input name="name" placeholder="Your name" value={form.name} onChange={handle} />
          </div>
        )}
        <div className="form-group">
          <label>Email Address</label>
          <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handle} />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input name="password" type="password" placeholder="••••••••" value={form.password} onChange={handle} />
        </div>
        {tab === "login" && (
          <div style={{ textAlign: "right", marginTop: -12, marginBottom: 18 }}>
            <a href="#" style={{ fontSize: "0.8rem", color: "var(--teal)", textDecoration: "none" }}>Forgot password?</a>
          </div>
        )}
        <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={submit}>
          {tab === "login" ? "Sign In" : "Create Account"}
        </button>
        <div className="auth-divider">or</div>
        <button className="btn-outline" style={{ width: "100%", justifyContent: "center" }}>
          <span>G</span> Continue with Google
        </button>
        <div className="auth-footer">
          {tab === "login" ? <>Don't have an account? <a href="#" onClick={e => { e.preventDefault(); setTab("signup"); }}>Sign up</a></> : <>Already have an account? <a href="#" onClick={e => { e.preventDefault(); setTab("login"); }}>Sign in</a></>}
        </div>
      </div>
    </div>
  );
}

// ── App ────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const { toasts, add: toast } = useToast();

  const pageMap = {
    home: <HomePage setPage={setPage} toast={toast} />,
    listings: <ListingsPage toast={toast} />,
    about: <AboutPage setPage={setPage} />,
    contact: <ContactPage toast={toast} />,
    login: <LoginPage toast={toast} />,
  };

  return (
    <>
      <style>{STYLES}</style>
      <title>TenanTOwner | Verified Rental Inventory Platform</title>
      {page !== "login" && <Navbar page={page} setPage={setPage} />}
      <main>{pageMap[page] || pageMap["home"]}</main>
      {page !== "login" && <Footer setPage={setPage} />}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className={`toast ${t.type}`}>
            <span>{t.type === "success" ? "✓" : "!"}</span>
            {t.msg}
          </div>
        ))}
      </div>
    </>
  );
}
