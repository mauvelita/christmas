<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mireille's Naughty List — Christmas Correspondence 2026</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Great+Vibes&family=Outfit:wght@300;400;500&display=swap" rel="stylesheet" />
  <style>
    :root {
      --parchment: #f5f0e6;
      --ivory: #eae1d2;
      --burgundy: #641e2b;
      --forest: #263d32;
      --gold: #b49a65;
      --ink: #28231f;
      --display: "Cormorant Garamond", Georgia, serif;
      --sans: "Outfit", system-ui, sans-serif;
      --script: "Great Vibes", cursive;

      --seal-size: 78px;
      --seal-letter-left: 1.35rem;
      --seal-letter-bottom: 1.05rem;
      --seal-envelope-size: 64px;
      --seal-open-size: 84px;
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      min-height: 100vh;
      background:
        radial-gradient(circle at 20% 10%, rgba(180,154,101,.16), transparent 35%),
        radial-gradient(circle at 80% 0%, rgba(185,140,137,.10), transparent 28%),
        var(--parchment);
      color: var(--ink);
      font-family: var(--sans);
      line-height: 1.6;
    }

    a { color: inherit; }
    button, input, textarea, select { font: inherit; }
    :focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }

    .site-header {
      position: relative;
      z-index: 20;
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      justify-content: space-between;
      align-items: center;
      padding: 1.25rem 1.5rem;
      border-bottom: 1px solid rgba(180,154,101,.25);
      background: rgba(245,240,230,.92);
    }

    .brand { text-decoration: none; display: grid; gap: .25rem; }
    .brand-title {
      font-family: var(--display);
      font-size: 1.25rem;
      letter-spacing: .18em;
      text-transform: uppercase;
      color: var(--burgundy);
    }
    .brand-sub {
      font-size: .7rem;
      letter-spacing: .22em;
      text-transform: uppercase;
      color: rgba(40,35,31,.5);
    }

    .site-header nav {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: .35rem;
    }
    .site-header nav a,
    .music-toggle {
      text-decoration: none;
      padding: .55rem .85rem;
      font-size: .72rem;
      letter-spacing: .16em;
      text-transform: uppercase;
      color: rgba(40,35,31,.7);
      background: transparent;
      border: 0;
      cursor: pointer;
    }
    .site-header nav a:hover,
    .site-header nav a.active {
      background: var(--burgundy);
      color: var(--parchment);
    }

    .music-toggle {
      display: inline-flex;
      align-items: center;
      gap: .45rem;
      border: 1px solid rgba(180,154,101,.45);
    }
    .music-toggle .music-mark {
      width: .55rem;
      height: .55rem;
      border-radius: 50%;
      background: rgba(40,35,31,.28);
    }
    .music-toggle.is-playing .music-mark {
      background: var(--burgundy);
      box-shadow: 0 0 0 3px rgba(100,30,43,.12);
    }
    .music-toggle.is-playing { color: var(--burgundy); }

    .music-prompt {
      display: block;
      width: 100%;
      border: 0;
      border-bottom: 1px solid rgba(180,154,101,.25);
      background: rgba(234,225,210,.9);
      color: var(--burgundy);
      padding: .55rem 1rem;
      font-size: .68rem;
      letter-spacing: .16em;
      text-transform: uppercase;
      cursor: pointer;
    }
    .music-prompt[hidden] { display: none; }

    #app { position: relative; z-index: 10; min-height: calc(100vh - 12rem); }

    .site-footer {
      border-top: 1px solid rgba(180,154,101,.25);
      text-align: center;
      padding: 2.5rem 1.5rem;
      color: rgba(40,35,31,.6);
      font-size: .95rem;
    }
    .footer-title {
      font-family: var(--display);
      letter-spacing: .28em;
      text-transform: uppercase;
      color: rgba(100,30,43,.8);
      font-size: .85rem;
    }
    .signature {
      font-family: var(--script);
      font-size: 1.5rem;
      color: var(--burgundy);
      margin: .75rem 0 0;
    }

    .page { width: min(1100px, calc(100% - 2rem)); margin: 0 auto; padding: 3rem 0 4rem; }
    .center { text-align: center; }
    .eyebrow {
      font-size: .72rem;
      letter-spacing: .3em;
      text-transform: uppercase;
      color: var(--gold);
      margin: 0;
    }
    h1, h2, h3 { font-family: var(--display); font-weight: 600; line-height: 1.1; }
    .hero-title {
      font-size: clamp(2.8rem, 9vw, 5.8rem);
      color: var(--burgundy);
      margin: 1rem 0 .5rem;
    }
    .hero-sub {
      font-family: var(--display);
      font-style: italic;
      font-size: clamp(1.15rem, 3vw, 1.6rem);
      color: rgba(40,35,31,.75);
      margin: 0;
    }
    .lede {
      max-width: 38rem;
      margin: 1.5rem auto 0;
      color: rgba(40,35,31,.75);
      font-size: 1.05rem;
    }
    .rule {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin: 1.75rem auto;
      max-width: 28rem;
    }
    .rule::before, .rule::after {
      content: "";
      flex: 1;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--gold), transparent);
    }

    .btn {
      display: inline-block;
      margin-top: 2rem;
      padding: 1rem 1.75rem;
      border: 1px solid var(--burgundy);
      background: var(--burgundy);
      color: var(--parchment);
      text-decoration: none;
      letter-spacing: .2em;
      text-transform: uppercase;
      font-size: .72rem;
      cursor: pointer;
    }
    .btn:hover { background: var(--ink); border-color: var(--ink); }
    .btn-ghost {
      background: transparent;
      color: var(--ink);
      border-color: rgba(180,154,101,.55);
    }
    .btn-ghost:hover {
      border-color: var(--burgundy);
      color: var(--burgundy);
      background: transparent;
    }

    .countdown {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: .75rem;
      max-width: 28rem;
      margin: 2rem auto 0;
    }
    .countdown div {
      border: 1px solid rgba(180,154,101,.35);
      background: rgba(234,225,210,.7);
      padding: .85rem .4rem;
    }
    .countdown strong {
      display: block;
      font-family: var(--display);
      font-size: 1.7rem;
      color: var(--burgundy);
    }
    .countdown span {
      font-size: .65rem;
      letter-spacing: .2em;
      text-transform: uppercase;
      color: rgba(40,35,31,.55);
    }

    .grid-3 {
      display: grid;
      gap: 1.75rem;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      margin-top: 2.5rem;
    }
    .envelope-card { text-decoration: none; color: inherit; display: block; }

    .envelope,
    .closed-envelope {
      position: relative;
      overflow: hidden;
      color: var(--parchment);
      box-shadow:
        0 1px 0 rgba(255,255,255,.18) inset,
        0 14px 28px rgba(40,35,31,.16),
        0 2px 4px rgba(40,35,31,.08);
    }

    .envelope {
      min-height: 248px;
      padding: 1.5rem 1.4rem 1.7rem;
      transition: transform .25s ease, box-shadow .25s ease;
    }
    .envelope-card:hover .envelope {
      transform: translateY(-4px);
      box-shadow:
        0 1px 0 rgba(255,255,255,.18) inset,
        0 20px 34px rgba(40,35,31,.18);
    }

    .envelope::before,
    .closed-envelope::before,
    .envelope::after,
    .closed-envelope::after {
      content: "";
      position: absolute;
      pointer-events: none;
    }

    .envelope::after,
    .closed-envelope::after {
      inset: 0;
      background:
        linear-gradient(118deg, rgba(255,255,255,.10), transparent 28%),
        linear-gradient(-118deg, rgba(0,0,0,.10), transparent 28%),
        linear-gradient(62deg, transparent 46%, rgba(0,0,0,.08) 50%, transparent 54%),
        linear-gradient(-62deg, transparent 46%, rgba(0,0,0,.08) 50%, transparent 54%);
    }

    .envelope::before,
    .closed-envelope::before {
      inset: 0 0 auto;
      height: 52%;
      background: linear-gradient(180deg, rgba(255,255,255,.16), rgba(0,0,0,.22));
      clip-path: polygon(0 0, 50% 100%, 100% 0);
      filter: drop-shadow(0 6px 6px rgba(0,0,0,.18));
      z-index: 1;
    }

    .envelope-top,
    .envelope h2,
    .envelope p,
    .closed-envelope .env-copy {
      position: relative;
      z-index: 2;
    }
    .envelope-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    .envelope-initial { font-family: var(--display); font-size: 2.4rem; }
    .envelope-status {
      border: 1px solid rgba(245,240,230,.4);
      padding: .25rem .45rem;
      font-size: .62rem;
      letter-spacing: .16em;
      text-transform: uppercase;
      background: rgba(0,0,0,.08);
    }
    .envelope h2 { margin: 3.4rem 0 .5rem; font-size: 2rem; }
    .envelope p { margin: 0; font-size: .92rem; color: rgba(245,240,230,.86); }
    .card-caption {
      text-align: center;
      margin-top: .75rem;
      font-size: .7rem;
      letter-spacing: .2em;
      text-transform: uppercase;
      color: rgba(40,35,31,.55);
    }

    .envelope-stage { max-width: 38rem; margin: 0 auto; }

    .closed-envelope {
      width: 100%;
      border: 0;
      cursor: pointer;
      min-height: 280px;
      padding: 4.2rem 1.5rem 2.4rem;
      text-align: center;
    }
    .closed-envelope .env-copy span {
      display: block;
      font-size: .7rem;
      letter-spacing: .28em;
      text-transform: uppercase;
      opacity: .82;
    }
    .closed-envelope .env-copy strong {
      display: block;
      margin-top: 1rem;
      font-family: var(--display);
      font-size: 1.8rem;
      font-weight: 500;
    }

    .seal {
      position: absolute;
      z-index: 3;
      width: var(--seal-envelope-size);
      height: auto;
      object-fit: contain;
      object-position: center;
      pointer-events: none;
      background: transparent;
    }
    .envelope .seal {
      left: 50%;
      top: 38%;
      width: var(--seal-envelope-size);
      transform: translate(-50%, -50%);
    }
    .closed-envelope .seal {
      left: 50%;
      top: 46%;
      width: var(--seal-open-size);
      transform: translate(-50%, -50%);
    }
    .closed-envelope .env-copy { margin-top: 6.6rem; }

    .letter-stack {
      position: relative;
      max-width: 40rem;
      margin: 0 auto;
    }
    .letter-stack::before,
    .letter-stack::after {
      content: "";
      position: absolute;
      inset: 10px 8px -8px 10px;
      background: #f3eadc;
      box-shadow: 0 8px 18px rgba(40,35,31,.08);
      z-index: 0;
    }
    .letter-stack::after {
      inset: 18px -4px -14px 16px;
      background: #efe4d4;
      transform: rotate(.4deg);
    }

    .letter {
      position: relative;
      z-index: 1;
      margin: 0 auto;
      max-width: 40rem;
      padding: 2.9rem 1.85rem 5.6rem;
      color: inherit;
      background-color: #f7f1e6;
      background-image:
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.55 0 0 0 0 0.48 0 0 0 0 0.38 0 0 0 .05 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"),
        linear-gradient(180deg, rgba(255,255,255,.35), transparent 18%),
        repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(180,154,101,.07) 28px);
      border: 1px solid rgba(196,178,146,.45);
      box-shadow:
        0 1px 0 rgba(255,255,255,.7) inset,
        1px 0 0 rgba(255,255,255,.25) inset,
        0 18px 36px rgba(40,35,31,.12),
        0 2px 4px rgba(40,35,31,.06);
      animation: rise .7s ease;
    }
    .letter::before {
      content: "";
      position: absolute;
      inset: 0;
      pointer-events: none;
      background:
        linear-gradient(90deg, rgba(90,70,40,.05), transparent 8%, transparent 92%, rgba(90,70,40,.04)),
        linear-gradient(180deg, transparent 72%, rgba(90,70,40,.035));
    }
    @keyframes rise {
      from { opacity: 0; transform: translateY(18px); }
      to { opacity: 1; transform: none; }
    }

    .letter-meta {
      font-size: .7rem;
      letter-spacing: .28em;
      text-transform: uppercase;
    }
    .letter h1 { margin: .8rem 0 0; font-size: clamp(2rem, 5vw, 2.8rem); }
    .letter .greeting {
      font-family: var(--display);
      font-style: italic;
      font-size: 1.45rem;
      margin: 1.5rem 0 0;
    }
    .letter .body p { font-size: 1.05rem; line-height: 1.85; }
    .wish-box {
      margin-top: 1.75rem;
      padding-left: 1rem;
      border-left: 2px solid rgba(180,154,101,.7);
    }
    .wish-box .label,
    .memories .label {
      font-size: .68rem;
      letter-spacing: .2em;
      text-transform: uppercase;
      opacity: .7;
    }
    .wish-box p {
      font-family: var(--display);
      font-size: 1.25rem;
      margin: .5rem 0 0;
    }
    .memories { margin-top: 1.75rem; }
    .memories ul { padding-left: 1.1rem; margin: .6rem 0 0; }
    .letter .sign {
      font-family: var(--script);
      font-size: 1.55rem;
      line-height: 1.35;
      margin: 2.5rem 0 1.4rem;
      padding-left: 5.2rem;
    }

    .stamp {
      position: absolute;
      top: 1.15rem;
      right: 1.15rem;
      width: 52px;
      opacity: .92;
    }
    .letter .seal {
      left: var(--seal-letter-left);
      bottom: var(--seal-letter-bottom);
      width: var(--seal-size);
      transform: none;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: .75rem;
      justify-content: center;
      margin-top: 1.75rem;
    }

    .gift-box {
      width: 14rem;
      aspect-ratio: 1;
      margin: 0 auto;
      background:
        linear-gradient(180deg, rgba(255,255,255,.08), transparent 30%),
        var(--burgundy);
      position: relative;
      border: 0;
      cursor: pointer;
      box-shadow:
        0 1px 0 rgba(255,255,255,.12) inset,
        0 18px 34px rgba(40,35,31,.16);
    }
    .gift-box::before,
    .gift-box::after {
      content: "";
      position: absolute;
      background: var(--gold);
    }
    .gift-box::before {
      inset: 0 auto;
      left: 50%;
      width: 1.7rem;
      transform: translateX(-50%);
    }
    .gift-box::after {
      inset: auto 0;
      top: 50%;
      height: 1.7rem;
      transform: translateY(-50%);
    }
    .gift-reveal {
      max-width: 28rem;
      margin: 0 auto;
      padding: 2rem 1.5rem;
      border: 1px solid rgba(180,154,101,.35);
      background:
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.55 0 0 0 0 0.48 0 0 0 0 0.38 0 0 0 .04 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"),
        rgba(234,225,210,.94);
      box-shadow: 0 16px 32px rgba(40,35,31,.1);
      animation: rise .6s ease;
    }
    .gift-reveal h3 { color: var(--burgundy); font-size: 2rem; margin: .5rem 0; }

    .write-form {
      margin-top: 1.5rem;
      padding: 1.5rem;
      border: 1px solid rgba(180,154,101,.35);
      background:
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.55 0 0 0 0 0.48 0 0 0 0 0.38 0 0 0 .04 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"),
        repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(180,154,101,.1) 28px),
        rgba(234,225,210,.94);
      box-shadow: 0 12px 26px rgba(40,35,31,.08);
    }
    .write-form label {
      display: block;
      font-size: .7rem;
      letter-spacing: .22em;
      text-transform: uppercase;
      color: rgba(100,30,43,.8);
    }
    .write-form textarea {
      width: 100%;
      margin-top: .75rem;
      min-height: 8rem;
      border: 1px solid rgba(180,154,101,.35);
      background: rgba(247,241,230,.88);
      padding: .9rem;
      font-family: var(--display);
      font-size: 1.1rem;
      line-height: 1.7;
      resize: vertical;
    }
    .write-form .row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      margin-top: .75rem;
    }
    .muted { color: rgba(40,35,31,.55); font-size: .85rem; }
    .ok { color: var(--forest); margin-top: .75rem; }

    .guestbook-list { list-style: none; padding: 0; margin: 1.5rem 0 0; }
    .guestbook-list li {
      border: 1px solid rgba(180,154,101,.25);
      background: rgba(247,241,230,.78);
      padding: 1rem 1.15rem;
      margin-bottom: .75rem;
      box-shadow: 0 6px 14px rgba(40,35,31,.05);
    }

    .snow {
      pointer-events: none;
      position: fixed;
      inset: 0;
      overflow: hidden;
      z-index: 1;
    }
    .flake {
      position: absolute;
      top: -10px;
      border-radius: 50%;
      background: #fff;
      animation: fall linear infinite;
    }
    @keyframes fall { to { transform: translateY(110vh) translateX(12px); } }

    @media (prefers-reduced-motion: reduce) {
      .snow { display: none; }
      .envelope-card:hover .envelope,
      .letter,
      .gift-reveal { animation: none; transform: none; }
    }

    @media (max-width: 640px) {
      .site-header { padding: 1rem; }
      .letter { padding: 2.1rem 1.15rem 5.2rem; }
      .letter .sign { padding-left: 4.2rem; }
      .countdown strong { font-size: 1.3rem; }
      .closed-envelope { min-height: 250px; }
      :root {
        --seal-size: 64px;
        --seal-envelope-size: 54px;
        --seal-open-size: 70px;
      }
    }

    @media print {
      body { background: #fff; }
      .no-print, .snow, .site-header, .site-footer, .actions, .write-form, .music-prompt { display: none !important; }
      .letter-stack::before, .letter-stack::after { display: none; }
      .letter { box-shadow: none; }
    }
  </style>
</head>
<body>
  <div class="snow" aria-hidden="true" id="snow"></div>

  <audio id="bg-music" loop preload="metadata" src="christmas.mp3"></audio>

  <header class="site-header no-print">
    <a href="#/" class="brand">
      <span class="brand-title">Mireille's Naughty List</span>
      <span class="brand-sub">Christmas Correspondence · 2026</span>
    </a>
    <nav aria-label="Primary">
      <a href="#/">Invitation</a>
      <a href="#/guestbook">Guestbook</a>
      <button type="button" class="music-toggle" id="music-toggle" aria-pressed="false" aria-label="Play music">
        <span class="music-mark" aria-hidden="true"></span>
        <span id="music-label">Music off</span>
      </button>
    </nav>
  </header>

  <button type="button" class="music-prompt no-print" id="music-prompt" hidden>The music is waiting. Tap here to begin.</button>

  <main id="app"></main>

  <footer class="site-footer no-print">
    <p class="footer-title">Mireille's Naughty List</p>
    <p>Daddy's home, darlings. And he's come bearing gifts.</p>
    <p class="signature">Your Naughty Girl, Mireille.</p>
  </footer>

  <script>
    const ASSETS = {
      music: "christmas.mp3",
      seal: "stamp.jpeg"
    };

    const LPA = {
      recipients: [
        {
          id: "camille",
          name: "Camille",
          initials: "C",
          description: "Keeper of late-night bookshops and perfect first sentences.",
          letterStatus: "ready",
          envelope: "#6E2432",
          paper: "#F7F1E6",
          ink: "#3A1A20",
          themeAccent: "#641E2B",
          greeting: "Ma chère Camille,",
          letter: "This year I keep returning to the way you notice small things — the colour of a winter sky, the exact weight of a good sentence, the kindness in a shared silence. You make ordinary evenings feel curated by affection.\n\nI wanted this Christmas to feel like an invitation slipped under a door: private, warm, and meant only for you.",
          wish: "May the coming year bring you rooms filled with soft light, books that stay with you, and people who write back.",
          memories: [
            "The café near Saint-Germain where we stayed until closing.",
            "Your scarf left on the chair, smelling faintly of orange blossom."
          ],
          signature: "Mireille's Naughty List\nDaddy's home, darlings. And he's come bearing gifts.\nYour Naughty Girl, Mireille.",
          gift: {
            name: "A leather-bound journal & fountain pen",
            description: "Cream pages, a burgundy ribbon marker, and a pen that writes like a quiet conversation.",
            why: "Because your thoughts deserve a beautiful place to land before they become letters.",
            final: "May every page hold a little winter light."
          }
        },
        {
          id: "julien",
          name: "Julien",
          initials: "J",
          description: "Collector of film stills, vinyl sleeves, and good bread.",
          letterStatus: "ready",
          envelope: "#2F4A3D",
          paper: "#F6F0E4",
          ink: "#1E2C26",
          themeAccent: "#263D32",
          greeting: "Cher Julien,",
          letter: "I still think of the way you arrange a room before people arrive — a record chosen carefully, a candle lit as if the evening itself were a guest. You have a gift for making friendship feel intentional.\n\nThis letter is my way of saying thank you for every December that felt less cold because you were in it.",
          wish: "May 2027 give you long dinners, perfect lighting, and stories worth repeating.",
          memories: [
            "That December screening where we missed the last Métro on purpose.",
            "You teaching me how to choose oranges by scent alone."
          ],
          signature: "Mireille's Naughty List\nDaddy's home, darlings. And he's come bearing gifts.\nYour Naughty Girl, Mireille.",
          gift: {
            name: "A vintage-inspired cocktail set",
            description: "Cut-glass tumblers, a slender mixing spoon, and a linen napkin embroidered with a tiny star.",
            why: "For the evenings you host without announcing them — just music, citrus, and conversation.",
            final: "Pour the first one slowly. Christmas improves with ceremony."
          }
        },
        {
          id: "eleonore",
          name: "Éléonore",
          initials: "É",
          description: "Lover of ateliers, pressed flowers, and precise kindness.",
          letterStatus: "ready",
          envelope: "#C4A09C",
          paper: "#F8F3EB",
          ink: "#28231F",
          themeAccent: "#B98C89",
          greeting: "Dear Éléonore,",
          letter: "There is a particular elegance in the way you give attention — never rushed, never wasted. You taught me that beauty is often a matter of pacing: how slowly a ribbon is tied, how carefully a sentence is finished.\n\nI made this little Christmas correspondence for you as one more object to keep among the things that feel personal.",
          wish: "May the new year arrive like a well-cut invitation: clear, lovely, and full of promise.",
          memories: [
            "The afternoon we pressed holly leaves between dictionary pages.",
            "Your note left on my coat pocket after the gallery opening."
          ],
          signature: "Mireille's Naughty List\nDaddy's home, darlings. And he's come bearing gifts.\nYour Naughty Girl, Mireille.",
          gift: {
            name: "A silk scarf in winter botanicals",
            description: "Ivory silk printed with muted holly, fern, and a discreet gold edge.",
            why: "It felt like something you might find in an antique department-store window — soft, theatrical, and yours.",
            final: "Wear it when the city feels too loud."
          }
        }
      ]
    };

    (() => {
      const app = document.getElementById("app");
      const snow = document.getElementById("snow");
      const music = document.getElementById("bg-music");
      const musicToggle = document.getElementById("music-toggle");
      const musicLabel = document.getElementById("music-label");
      const musicPrompt = document.getElementById("music-prompt");
      const GB_KEY = "lpa.guestbook.v1";
      let countdownTimer;
      let autoplayTried = false;

      music.src = ASSETS.music;

      const escapeHtml = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
      const getRecipient = (id) => LPA.recipients.find((r) => r.id === id);
      const getGuestbook = () => { try { return JSON.parse(localStorage.getItem(GB_KEY) || "[]"); } catch { return []; } };

      function sealImg(extraClass) {
        return `<img class="seal ${extraClass || ""}" src="${ASSETS.seal}" alt="" onerror="this.remove()" />`;
      }

      function setMusicUi(playing) {
        musicToggle.classList.toggle("is-playing", playing);
        musicToggle.setAttribute("aria-pressed", playing ? "true" : "false");
        musicToggle.setAttribute("aria-label", playing ? "Pause music" : "Play music");
        musicLabel.textContent = playing ? "Music on" : "Music off";
      }

      async function startMusic() {
        try {
          await music.play();
          musicPrompt.hidden = true;
          setMusicUi(true);
          return true;
        } catch {
          setMusicUi(false);
          return false;
        }
      }

      function pauseMusic() {
        music.pause();
        setMusicUi(false);
      }

      music.addEventListener("play", () => setMusicUi(true));
      music.addEventListener("pause", () => setMusicUi(false));

      musicToggle.addEventListener("click", () => {
        if (music.paused) startMusic();
        else pauseMusic();
      });

      musicPrompt.addEventListener("click", () => {
        startMusic();
      });

      async function tryAutoplayOnce() {
        if (autoplayTried) return;
        autoplayTried = true;
        const started = await startMusic();
        if (!started) musicPrompt.hidden = false;
      }

      function makeSnow() {
        if (!snow || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        for (let i = 0; i < 34; i += 1) {
          const flake = document.createElement("span");
          flake.className = "flake";
          flake.style.left = ((i * 17) % 100) + "%";
          flake.style.width = flake.style.height = (2 + (i % 4)) + "px";
          flake.style.opacity = String(0.25 + (i % 5) * 0.1);
          flake.style.animationDuration = (10 + (i % 8)) + "s";
          flake.style.animationDelay = ((i % 10) * 0.4) + "s";
          snow.appendChild(flake);
        }
      }

      function christmasParts() {
        const now = new Date();
        let target = new Date(now.getFullYear(), 11, 25);
        if (now > target) target = new Date(now.getFullYear() + 1, 11, 25);
        const diff = Math.max(0, target - now);
        return {
          days: Math.floor(diff / 86400000),
          hours: Math.floor((diff / 3600000) % 24),
          minutes: Math.floor((diff / 60000) % 60),
          seconds: Math.floor((diff / 1000) % 60)
        };
      }

      function pad(n) { return String(n).padStart(2, "0"); }

      function countdownHtml() {
        const c = christmasParts();
        return `<div><strong>${pad(c.days)}</strong><span>Days</span></div><div><strong>${pad(c.hours)}</strong><span>Hours</span></div><div><strong>${pad(c.minutes)}</strong><span>Minutes</span></div><div><strong>${pad(c.seconds)}</strong><span>Seconds</span></div>`;
      }

      function stampSvg() {
        return `<svg class="stamp" viewBox="0 0 70 90" aria-hidden="true"><rect width="70" height="90" rx="4" fill="#F7F1E6" stroke="#B98C89" stroke-width="3"/><rect x="8" y="10" width="54" height="54" fill="none" stroke="#B49A65"/><circle cx="35" cy="37" r="14" fill="#B98C89" opacity=".7"/><text x="35" y="80" text-anchor="middle" fill="#641E2B" font-family="Georgia" font-size="10">NOEL</text></svg>`;
      }

      function renderInvitation() {
        app.innerHTML = `<section class="page center"><p class="eyebrow">A private Christmas invitation</p><h1 class="hero-title">Mireille's Naughty List</h1><p class="hero-sub">The Christmas Correspondence, 2026</p><div class="rule"></div><p class="lede">You are invited into a quiet salon of envelopes, letters, and gifts chosen with care. This is a correspondence prepared by Mireille for the people he holds dear.</p><p class="muted" style="letter-spacing:.18em;text-transform:uppercase;margin-top:1rem">A little something, chosen with affection.</p><a class="btn" href="#/guestbook">Enter the Christmas Salon</a><p class="eyebrow" style="margin-top:2.5rem">Until Christmas morning</p><div class="countdown" id="countdown" aria-live="polite">${countdownHtml()}</div></section>`;
        clearInterval(countdownTimer);
        countdownTimer = setInterval(() => {
          const el = document.getElementById("countdown");
          if (el) el.innerHTML = countdownHtml();
        }, 1000);
      }

      function renderGuestbook() {
        const entries = getGuestbook();
        app.innerHTML = `<section class="page"><div class="center"><p class="eyebrow">The Guestbook</p><h1 class="hero-title" style="font-size:clamp(2.4rem,7vw,3.6rem)">Recipient Directory</h1><p class="lede">Each envelope holds a private Christmas correspondence. Gifts stay sealed until after the letter.</p><div class="rule"></div></div><div class="grid-3">${LPA.recipients.map((r) => `<a class="envelope-card" href="#/letter/${r.id}"><article class="envelope" style="background:${r.envelope}">${sealImg()}<div class="envelope-top"><span class="envelope-initial">${escapeHtml(r.initials)}</span><span class="envelope-status">${escapeHtml(r.letterStatus)}</span></div><h2>${escapeHtml(r.name)}</h2><p>${escapeHtml(r.description)}</p></article><p class="card-caption">Open the envelope</p></a>`).join("")}</div><form class="write-form" id="guestbook-form" style="max-width:40rem;margin:3rem auto 0"><label for="gb-message">Shared Christmas Guestbook</label><p style="font-family:var(--display);font-size:1.4rem;margin:.4rem 0 0">Leave a festive note for the salon</p><textarea id="gb-message" maxlength="400" required placeholder="Write a Christmas message for everyone…"></textarea><div class="row"><span class="muted" id="gb-count">400 characters remaining</span><button class="btn" type="submit" style="margin-top:0">Leave a message</button></div><p class="ok" id="gb-ok" hidden>Sealed and saved — thank you for writing.</p></form><ul class="guestbook-list" style="max-width:40rem;margin:1.5rem auto 0">${entries.length ? entries.map((e) => `<li><p style="font-family:var(--display);font-size:1.15rem;margin:0">${escapeHtml(e.message)}</p><p class="muted" style="margin:.5rem 0 0;letter-spacing:.16em;text-transform:uppercase;font-size:.72rem">${escapeHtml(e.author)} · ${escapeHtml(e.date)}</p></li>`).join("") : `<li class="center muted">The shared guestbook is still quiet.</li>`}</ul></section>`;
        const ta = document.getElementById("gb-message");
        document.getElementById("gb-count").textContent = (400 - ta.value.length) + " characters remaining";
        ta.addEventListener("input", () => { document.getElementById("gb-count").textContent = (400 - ta.value.length) + " characters remaining"; });
        document.getElementById("guestbook-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const message = ta.value.trim();
          if (!message) return;
          localStorage.setItem(GB_KEY, JSON.stringify([{ message, author: "Guest", date: new Date().toLocaleDateString() }, ...getGuestbook()]));
          document.getElementById("gb-ok").hidden = false;
          setTimeout(renderGuestbook, 700);
        });
      }

      function renderLetter(id) {
        const r = getRecipient(id);
        if (!r) {
          app.innerHTML = `<section class="page center"><h1>Letter not found</h1><a class="btn" href="#/guestbook">Return to guestbook</a></section>`;
          return;
        }
        app.innerHTML = `<section class="page"><div class="center"><p class="eyebrow">The Correspondence</p><h1 class="hero-title" style="font-size:clamp(2.2rem,6vw,3.2rem)">For ${escapeHtml(r.name)}</h1></div><div class="envelope-stage" id="letter-stage"><button class="closed-envelope" id="open-envelope" style="background:${r.envelope}">${sealImg()}<span class="env-copy"><span>Click to open</span><strong>Your letter awaits</strong></span></button></div></section>`;
        document.getElementById("open-envelope").addEventListener("click", () => {
          const paragraphs = r.letter.split("\n\n").map((p) => `<p>${escapeHtml(p)}</p>`).join("");
          document.getElementById("letter-stage").innerHTML = `<div class="letter-stack"><article class="letter" style="background-color:${r.paper};color:${r.ink}">${stampSvg()}${sealImg()}<p class="letter-meta" style="color:${r.themeAccent}">Private correspondence · 2026</p><h1>${escapeHtml(r.name)}</h1><div class="rule" style="margin:1.25rem 0"></div><p class="greeting">${escapeHtml(r.greeting)}</p><div class="body">${paragraphs}</div><div class="wish-box"><div class="label">A Christmas wish</div><p>${escapeHtml(r.wish)}</p></div><div class="memories"><div class="label">Remembered fondly</div><ul>${r.memories.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}</ul></div><p class="sign" style="color:${r.themeAccent}">${escapeHtml(r.signature).replaceAll("\n", "<br>")}</p></article></div><div class="actions no-print"><button class="btn btn-ghost" type="button" id="print-letter">Print / Save PDF</button><a class="btn" href="#/gift/${r.id}">There is something else for you…</a></div><form class="write-form no-print" id="reply-form"><label for="reply">Letter back to Mireille</label><p style="font-family:var(--display);font-size:1.35rem;margin:.35rem 0 0">Compose a personal response</p><textarea id="reply" maxlength="1200" required placeholder="Write your letter here…"></textarea><div class="row"><span class="muted">Private on this device</span><button class="btn" type="submit" style="margin-top:0">Send letter</button></div><p class="ok" id="reply-ok" hidden>Sealed and saved — thank you for writing.</p></form>`;
          document.getElementById("print-letter").addEventListener("click", () => window.print());
          document.getElementById("reply-form").addEventListener("submit", (e) => {
            e.preventDefault();
            localStorage.setItem("lpa.reply." + r.id, JSON.stringify({ message: document.getElementById("reply").value.trim(), at: new Date().toISOString() }));
            document.getElementById("reply-ok").hidden = false;
            e.target.reset();
          });
        });
      }

      function renderGift(id) {
        const r = getRecipient(id);
        if (!r) {
          app.innerHTML = `<section class="page center"><h1>Gift not found</h1><a class="btn" href="#/guestbook">Return</a></section>`;
          return;
        }
        app.innerHTML = `<section class="page center"><p class="eyebrow">The Presents</p><h1 class="hero-title" style="font-size:clamp(2.2rem,6vw,3.2rem)">A gift for ${escapeHtml(r.name)}</h1><p class="lede">Chosen quietly, wrapped carefully, revealed only here.</p><div style="margin-top:2.5rem" id="gift-stage"><button class="gift-box" id="open-gift" aria-label="Open the gift"></button><p class="card-caption">Untie the ribbon</p></div><p style="margin-top:2rem"><a class="muted" href="#/letter/${r.id}">Return to the letter</a></p></section>`;
        document.getElementById("open-gift").addEventListener("click", () => {
          document.getElementById("gift-stage").innerHTML = `<div class="gift-reveal"><p class="eyebrow">For you</p><h3>${escapeHtml(r.gift.name)}</h3><p>${escapeHtml(r.gift.description)}</p><p class="muted" style="font-style:italic">${escapeHtml(r.gift.why)}</p><p class="signature">${escapeHtml(r.gift.final)}</p></div>`;
        });
      }

      function setActiveNav() {
        const hash = location.hash || "#/";
        document.querySelectorAll(".site-header nav a").forEach((a) => {
          const href = a.getAttribute("href");
          a.classList.toggle("active", href === "#/" ? (hash === "#/" || hash === "#" || hash === "") : hash.startsWith(href));
        });
      }

      function route() {
        clearInterval(countdownTimer);
        const parts = (location.hash || "#/").replace(/^#/, "").split("/").filter(Boolean);
        if (!parts.length) renderInvitation();
        else if (parts[0] === "guestbook") renderGuestbook();
        else if (parts[0] === "letter") renderLetter(parts[1]);
        else if (parts[0] === "gift") renderGift(parts[1]);
        else renderInvitation();
        setActiveNav();
      }

      window.addEventListener("hashchange", route);
      makeSnow();
      route();
      tryAutoplayOnce();
    })();
  </script>
</body>
</html>
