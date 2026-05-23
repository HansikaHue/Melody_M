import { useState, useEffect, useRef } from 'react';

const CARPET_IMG =
  'https://raw.githubusercontent.com/HansikaHue/unsolicited-assets/main/carpet.png';
const FORBES_IMG =
  'https://raw.githubusercontent.com/HansikaHue/unsolicited-assets/main/forbes.png';
const INSTA_IMG =
  'https://raw.githubusercontent.com/HansikaHue/unsolicited-assets/main/insta.png';

const GOLD = '#c8b86a';
const GREEN = '#2a3520';
const GREEN_DARK = '#1a2212';
const CREAM = '#f0ebe0';
const PAPER = '#d4b896';
const INK = '#1a1208';
const RED = '#8b1a1a';

const PAGES = [
  'Cover',
  'The Moment',
  'The Dossier',
  'The Replies',
  'PMO Skit',
  'World Tour',
  'Brand Voice',
  'Results',
  'Lessons',
];

const tweets = [
  {
    brand: 'Blinkit',
    handle: '@blinkit',
    av: 'B',
    bg: '#FFD700',
    fg: '#000',
    time: 'May 20, 2026 · 12:14 PM',
    text: 'Melody stonks today 📈🍫',
    likes: '91K',
    rt: '18K',
    reply: 'Stonks toh honge hi. Humne sirf ek PM bheja tha.',
    rLikes: '312K',
    rRt: '67K',
  },
  {
    brand: 'Blinkit',
    handle: '@blinkit',
    av: 'B',
    bg: '#FFD700',
    fg: '#000',
    time: 'May 20, 2026 · 1:02 PM',
    text: 'Seeing a sudden spike for Melody searches on the app 👀',
    likes: '44K',
    rt: '9K',
    reply: 'Spike? Hum toh bas Rome gaye the.',
    rLikes: '198K',
    rRt: '44K',
  },
  {
    brand: 'Zepto',
    handle: '@ZeptoNow',
    av: 'Z',
    bg: '#8B5CF6',
    fg: '#fff',
    time: 'May 20, 2026 · 12:44 PM',
    text: 'Melody stock value is rising. Not on the market. On our app. 📊',
    likes: '39K',
    rt: '7K',
    reply: 'Stock market mein nahi hain. Kirana mein hain. Since 1983.',
    rLikes: '156K',
    rRt: '38K',
  },
  {
    brand: 'Swiggy',
    handle: '@Swiggy',
    av: 'S',
    bg: '#FC8019',
    fg: '#fff',
    time: 'May 20, 2026 · 1:30 PM',
    text: 'First date gift idea 🍫✨',
    likes: '72K',
    rt: '15K',
    reply: 'Modi ji ne bhi yahi socha tha.',
    rLikes: '241K',
    rRt: '52K',
  },
  {
    brand: 'Swiggy Instamart',
    handle: '@SwiggyInstamart',
    av: 'SI',
    bg: '#FC8019',
    fg: '#fff',
    time: 'May 20, 2026 · 2:10 PM',
    text: 'Melody is currently out of stock 😔',
    likes: '88K',
    rt: '22K',
    reply: 'Sorry. Diplomatic emergency.',
    rLikes: '410K',
    rRt: '89K',
  },
  {
    brand: 'Air India',
    handle: '@airindia',
    av: 'AI',
    bg: '#C8102E',
    fg: '#fff',
    time: 'May 20, 2026 · 12:58 PM',
    text: "Some places don't need introductions. Just the right Melody. ✈️🇮🇹",
    likes: '58K',
    rt: '11K',
    reply: 'Hum pehle pahunche the. 👀',
    rLikes: '287K',
    rRt: '61K',
  },
  {
    brand: 'India Post',
    handle: '@IndiaPostOffice',
    av: 'IP',
    bg: '#c8102e',
    fg: '#fff',
    time: 'May 20, 2026 · 2:30 PM',
    text: 'Next day delivery for Melody! 24 Speed Post 📮',
    likes: '21K',
    rt: '4K',
    reply: 'Next day delivery? Humne same day kiya. Rome mein.',
    rLikes: '189K',
    rRt: '41K',
  },
  {
    brand: 'DTDC',
    handle: '@DTDC_India',
    av: 'D',
    bg: '#E31837',
    fg: '#fff',
    time: 'May 20, 2026 · 3:15 PM',
    text: 'Ye post itna chocolaty kyun hai? 🍫📦',
    likes: '31K',
    rt: '6K',
    reply: 'Best delivery network? Ask Modi ji.',
    rLikes: '134K',
    rRt: '29K',
  },
  {
    brand: 'YesMadam',
    handle: '@YesMadamIndia',
    av: 'YM',
    bg: '#FF69B4',
    fg: '#fff',
    time: 'May 20, 2026 · 3:45 PM',
    text: 'Melody before taking off to Italy 💅✨',
    likes: '47K',
    rt: '9K',
    reply: 'Facial ke baad glow toh ayega hi. Ask Meloni.',
    rLikes: '214K',
    rRt: '46K',
  },
  {
    brand: 'SBI Securities',
    handle: '@SBISecurities',
    av: 'SBI',
    bg: '#1B4F8A',
    fg: '#fff',
    time: 'May 20, 2026 · 4:20 PM',
    text: 'From kirana to the red carpet. The glow up of the decade. 🎬✨',
    likes: '22K',
    rt: '4K',
    reply:
      'Red carpet, blue bandhgala — Melody fits everywhere. ₹1 since 1983.',
    rLikes: '109K',
    rRt: '24K',
  },
];

const ubLines = [
  {
    trigger: 'When something massive happened in the news',
    response: '"We just make toffee."',
  },
  {
    trigger: 'When any brand tagged them in literally anything',
    response: '"We just make toffee."',
  },
  {
    trigger: 'When asked about the Parle Industries stock chaos',
    response: '"Unlisted. Unbothered. ₹1 since 1983."',
  },
  {
    trigger: 'When a Forbes creator asked for a collab',
    response: '"Net worth: ₹1. No notes."',
  },
  {
    trigger: 'When anyone asked if the price would ever change',
    response: '"We just make toffee."',
  },
  { trigger: 'When Meloni posted again in June', response: '"Grazie. 🇮🇹"' },
];

function useCounter(target, active) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) {
      setVal(0);
      return;
    }
    let v = 0;
    const inc = target / 120;
    const t = setInterval(() => {
      v += inc;
      if (v >= target) {
        setVal(target);
        clearInterval(t);
      } else setVal(Math.round(v));
    }, 16);
    return () => clearInterval(t);
  }, [active, target]);
  return val;
}

function FlipPage({ children, anim }) {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        animation: anim
          ? `${anim} 0.75s cubic-bezier(0.77,0,0.175,1) both`
          : 'none',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          overflowY: 'auto',
          overflowX: 'hidden',
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default function Magazine() {
  const [page, setPage] = useState(0);
  const [anim, setAnim] = useState('');
  const [prev, setPrev] = useState(null);
  const [prevAnim, setPrevAnim] = useState('');
  const [transitioning, setTransitioning] = useState(false);
  const touchStartX = useRef(null);

  const goTo = (next) => {
    if (transitioning) return;
    const clamped = Math.max(0, Math.min(PAGES.length - 1, next));
    if (clamped === page) return;
    const forward = clamped > page;
    setTransitioning(true);
    setPrev(page);
    setPrevAnim(forward ? 'pageExit' : 'pageExitBack');
    setPage(clamped);
    setAnim(forward ? 'pageEnter' : 'pageEnterBack');
    setTimeout(() => {
      setPrev(null);
      setPrevAnim('');
      setTransitioning(false);
    }, 800);
  };

  useEffect(() => {
    const h = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goTo(page + 1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') goTo(page - 1);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [page, transitioning]);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (!touchStartX.current) return;
    const d = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(d) > 50) d > 0 ? goTo(page + 1) : goTo(page - 1);
    touchStartX.current = null;
  };

  const c100 = useCounter(100, page === 7);
  const c340 = useCounter(340, page === 7);

  const pages = [
    <CoverPage goTo={goTo} />,
    <MomentPage />,
    <DossierPage />,
    <RepliesPage />,
    <SkitPage />,
    <WorldTourPage />,
    <BrandVoicePage />,
    <ResultsPage c100={c100} c340={c340} />,
    <LessonsPage />,
  ];

  const S = {
    root: {
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
      background: GREEN_DARK,
      fontFamily: "'Libre Baskerville', serif",
      position: 'relative',
    },
    nav: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 300,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 28px',
      background: 'rgba(26,34,18,0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(200,184,106,0.12)',
    },
    navBrand: {
      fontFamily: "'Playfair Display', serif",
      fontSize: 17,
      fontWeight: 900,
      color: GOLD,
      letterSpacing: -1,
      textTransform: 'uppercase',
    },
    navDots: { display: 'flex', alignItems: 'center', gap: 5 },
    navLbl: {
      fontFamily: "'Special Elite', monospace",
      fontSize: 8,
      letterSpacing: 3,
      color: 'rgba(240,235,224,0.35)',
      textTransform: 'uppercase',
      marginLeft: 10,
    },
    arrow: (side, hidden) => ({
      position: 'fixed',
      top: '50%',
      transform: 'translateY(-50%)',
      [side]: 10,
      zIndex: 300,
      width: 42,
      height: 42,
      borderRadius: '50%',
      background: 'rgba(200,184,106,0.08)',
      border: '1px solid rgba(200,184,106,0.18)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      fontSize: 17,
      color: 'rgba(200,184,106,0.5)',
      userSelect: 'none',
      opacity: hidden ? 0 : 1,
      pointerEvents: hidden ? 'none' : 'auto',
      transition: 'all 0.2s',
    }),
    stage: {
      width: '100%',
      height: '100%',
      position: 'relative',
      perspective: 2000,
    },
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Special+Elite&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap');
        * { margin:0; padding:0; box-sizing:border-box; }
        @keyframes pageEnter { from { transform:translateX(100%) rotateY(-8deg); opacity:0.4; } to { transform:translateX(0) rotateY(0); opacity:1; } }
        @keyframes pageExit { from { transform:translateX(0) rotateY(0); opacity:1; } to { transform:translateX(-30%) rotateY(4deg); opacity:0; } }
        @keyframes pageEnterBack { from { transform:translateX(-100%) rotateY(8deg); opacity:0.4; } to { transform:translateX(0) rotateY(0); opacity:1; } }
        @keyframes pageExitBack { from { transform:translateX(0) rotateY(0); opacity:1; } to { transform:translateX(30%) rotateY(-4deg); opacity:0; } }
        @keyframes stampIn { from { transform:rotate(-5deg) scale(3); opacity:0; } to { transform:rotate(-5deg) scale(1); opacity:0.9; } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
        ::-webkit-scrollbar { width:3px; } ::-webkit-scrollbar-thumb { background:rgba(200,184,106,0.2); }
      `}</style>
      <div style={S.root} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <nav style={S.nav}>
          <div style={S.navBrand}>Unsolicited</div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={S.navDots}>
              {PAGES.map((_, i) => (
                <div
                  key={i}
                  onClick={() => goTo(i)}
                  style={{
                    width: i === page ? 18 : 5,
                    height: 5,
                    borderRadius: i === page ? 3 : '50%',
                    background: i === page ? GOLD : 'rgba(200,184,106,0.2)',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                  }}
                />
              ))}
            </div>
            <div style={S.navLbl}>{PAGES[page]}</div>
          </div>
        </nav>
        <div style={S.arrow('left', page === 0)} onClick={() => goTo(page - 1)}>
          ←
        </div>
        <div
          style={S.arrow('right', page === PAGES.length - 1)}
          onClick={() => goTo(page + 1)}
        >
          →
        </div>
        <div style={S.stage}>
          {prev !== null && <FlipPage anim={prevAnim}>{pages[prev]}</FlipPage>}
          <FlipPage anim={anim}>{pages[page]}</FlipPage>
        </div>
      </div>
    </>
  );
}

// ─────────────────────────────────────────
// PAGE COMPONENTS
// ─────────────────────────────────────────

function CoverPage({ goTo }) {
  const P = {
    page: {
      background: GREEN,
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      paddingTop: 52,
      overflow: 'hidden',
      position: 'relative',
    },
    bar: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '10px 36px',
      borderBottom: '1px solid rgba(240,235,224,0.1)',
      fontFamily: "'Special Elite',monospace",
      fontSize: 8,
      letterSpacing: 3,
      color: 'rgba(240,235,224,0.28)',
      textTransform: 'uppercase',
      flexShrink: 0,
    },
    body: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '16px 36px 0',
      position: 'relative',
      zIndex: 2,
    },
    badge: {
      fontFamily: "'Special Elite',monospace",
      fontSize: 8,
      letterSpacing: 4,
      color: GOLD,
      border: `1px solid ${GOLD}`,
      padding: '4px 10px',
      display: 'inline-block',
      textTransform: 'uppercase',
      marginBottom: 16,
      width: 'fit-content',
    },
    title: {
      fontFamily: "'Playfair Display',serif",
      fontSize: 'clamp(54px,10vw,100px)',
      fontWeight: 900,
      lineHeight: 0.88,
      color: CREAM,
      letterSpacing: -4,
      textTransform: 'uppercase',
      animation: 'fadeUp 0.9s ease both',
    },
    rule: {
      height: 1.5,
      background: 'rgba(240,235,224,0.13)',
      margin: '16px 0 14px',
    },
    cols: { display: 'flex', gap: 36, alignItems: 'flex-start' },
    headline: {
      flex: 1,
      fontFamily: "'Playfair Display',serif",
      fontSize: 'clamp(18px,2.6vw,30px)',
      fontWeight: 900,
      lineHeight: 1.1,
      color: CREAM,
      animation: 'fadeUp 0.9s 0.15s ease both',
    },
    right: {
      width: 270,
      flexShrink: 0,
      animation: 'fadeUp 0.9s 0.28s ease both',
    },
    deck: {
      fontSize: 11.5,
      lineHeight: 1.85,
      color: 'rgba(240,235,224,0.62)',
      borderLeft: `2px solid ${GOLD}`,
      paddingLeft: 13,
      marginBottom: 14,
    },
    byline: {
      fontFamily: "'Special Elite',monospace",
      fontSize: 8,
      letterSpacing: 2,
      color: 'rgba(240,235,224,0.32)',
      textTransform: 'uppercase',
      lineHeight: 2,
    },
    toc: {
      background: 'rgba(240,235,224,0.03)',
      border: '1px solid rgba(240,235,224,0.09)',
      padding: 14,
      marginTop: 12,
    },
    tocLbl: {
      fontFamily: "'Special Elite',monospace",
      fontSize: 7,
      letterSpacing: 3,
      color: 'rgba(240,235,224,0.28)',
      textTransform: 'uppercase',
      marginBottom: 8,
    },
    hint: {
      textAlign: 'center',
      padding: '8px 0 12px',
      fontFamily: "'Special Elite',monospace",
      fontSize: 8,
      letterSpacing: 3,
      color: 'rgba(240,235,224,0.18)',
      textTransform: 'uppercase',
      flexShrink: 0,
      animation: 'fadeUp 0.9s 0.5s ease both',
    },
    bgNum: {
      position: 'absolute',
      right: -20,
      bottom: -30,
      fontFamily: "'Playfair Display',serif",
      fontSize: 380,
      fontWeight: 900,
      color: 'rgba(200,184,106,0.03)',
      lineHeight: 1,
      pointerEvents: 'none',
      userSelect: 'none',
      zIndex: 1,
    },
  };
  return (
    <div style={P.page}>
      <div style={P.bar}>
        <span>Unsolicited</span>
        <span>Marketing Intelligence · Est. 2031</span>
        <span>Issue No. 001</span>
      </div>
      <div style={P.body}>
        <div style={P.bgNum}>1</div>
        <div style={P.badge}>
          The Accidental Icon Issue · May 2026 Revisited
        </div>
        <div style={P.title}>UNSOLICITED</div>
        <div style={P.rule} />
        <div style={P.cols}>
          <div style={P.headline}>
            How a{' '}
            <span style={{ color: GOLD, fontStyle: 'italic' }}>₹1 toffee</span>
            <br />
            became India's most
            <br />
            powerful diplomatic export
          </div>
          <div style={P.right}>
            <div style={P.deck}>
              Five years on, we revisit the 72 hours that turned Parle Melody
              from a nostalgic kirana staple into a global cultural artefact —
              and the marketing strategy that should have followed.
            </div>
            <div style={P.byline}>
              <span style={{ color: GOLD, display: 'block', letterSpacing: 1 }}>
                Hansika Bansal
              </span>
              Chief Marketing Archaeologist
              <br />
              Filed from 2031
            </div>
            <div style={P.toc}>
              <div style={P.tocLbl}>Contents</div>
              {PAGES.slice(1).map((p, i) => (
                <div
                  key={i}
                  onClick={() => goTo(i + 1)}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: "'Libre Baskerville',serif",
                    fontSize: 10,
                    color: 'rgba(240,235,224,0.45)',
                    padding: '3px 0',
                    borderBottom: '1px dotted rgba(240,235,224,0.09)',
                    cursor: 'pointer',
                  }}
                >
                  <span>{p}</span>
                  <span
                    style={{
                      color: 'rgba(240,235,224,0.22)',
                      fontFamily: "'Special Elite',monospace",
                      fontSize: 9,
                    }}
                  >
                    0{i + 2}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div style={P.hint}>← → arrow keys or click arrows to flip pages</div>
    </div>
  );
}

function ArtPage({ children, alt }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '70px 44px 44px',
        background: alt ? '#222e19' : GREEN,
      }}
    >
      {children}
    </div>
  );
}

function Eyebrow({ children }) {
  return (
    <div
      style={{
        fontFamily: "'Special Elite',monospace",
        fontSize: 8,
        letterSpacing: 4,
        color: 'rgba(240,235,224,0.26)',
        textTransform: 'uppercase',
        marginBottom: 8,
      }}
    >
      {children}
    </div>
  );
}

function ArtHead({ children }) {
  return (
    <div
      style={{
        fontFamily: "'Playfair Display',serif",
        fontSize: 'clamp(26px,3.8vw,44px)',
        fontWeight: 900,
        lineHeight: 1.06,
        color: CREAM,
        marginBottom: 14,
      }}
    >
      {children}
    </div>
  );
}

function ArtDeck({ children }) {
  return (
    <div
      style={{
        fontSize: 13,
        lineHeight: 1.9,
        color: 'rgba(240,235,224,0.7)',
        borderLeft: `3px solid ${GOLD}`,
        paddingLeft: 15,
        marginBottom: 24,
        maxWidth: 620,
      }}
    >
      {children}
    </div>
  );
}

function PullQuote({ children }) {
  return (
    <div
      style={{
        fontFamily: "'Playfair Display',serif",
        fontSize: 'clamp(14px,1.9vw,19px)',
        fontStyle: 'italic',
        fontWeight: 700,
        lineHeight: 1.5,
        color: GOLD,
        borderTop: `2px solid ${GOLD}`,
        borderBottom: `2px solid ${GOLD}`,
        padding: '16px 0',
        margin: '22px 0',
        textAlign: 'center',
        columnSpan: 'all',
      }}
    >
      {children}
    </div>
  );
}

function PhaseTag({ children }) {
  return (
    <div
      style={{
        display: 'inline-block',
        fontFamily: "'Special Elite',monospace",
        fontSize: 8,
        letterSpacing: 3,
        background: GOLD,
        color: GREEN_DARK,
        padding: '4px 10px',
        textTransform: 'uppercase',
        marginBottom: 12,
      }}
    >
      {children}
    </div>
  );
}

function MomentPage() {
  return (
    <ArtPage>
      <Eyebrow>May 20, 2026 · Rome, Italy</Eyebrow>
      <ArtHead>
        The <em style={{ color: GOLD }}>₹1 Toffee</em>
        <br />
        That Broke The Internet
      </ArtHead>
      <ArtDeck>
        Nobody at Parle Products planned for this. On a Tuesday morning in Rome,
        the most valuable piece of unsolicited marketing in Indian history was
        handed to a ₹1 toffee — completely free.
      </ArtDeck>
      <div
        style={{
          columns: 2,
          columnGap: 34,
          fontSize: 12,
          lineHeight: 2,
          color: 'rgba(240,235,224,0.58)',
        }}
      >
        <p style={{ marginBottom: 12 }}>
          Italian PM Giorgia Meloni posted a video to X. In it, she held up a
          familiar black-and-yellow packet and said, with visible delight:
          "Prime Minister Modi brought us a gift — a very, very good toffee."
          Modi, in a blue bandhgala, replied with a single word:{' '}
          <em>Melody.</em>
        </p>
        <p style={{ marginBottom: 12 }}>
          The clip crossed a million views in under an hour. By afternoon, 100
          million. Melody sold out on Blinkit, Zepto, and Swiggy Instamart
          nationwide. Shares of the unrelated Parle Industries hit upper circuit
          as retail investors saw "Parle" and acted accordingly.
        </p>
        <p style={{ marginBottom: 12 }}>
          The Modi–Meloni name coincidence — <em>Melodi</em> — had existed as a
          social media meme since 2023. But this was the first time an actual
          packet appeared on camera between two sitting Prime Ministers. The
          brand didn't plant it. Didn't brief anyone. Didn't spend a rupee.
        </p>
        <PullQuote>
          "The biggest unpaid media moment of 2026 had a 72-hour shelf life.
          What you did in those 72 hours was everything."
        </PullQuote>
        <p style={{ marginBottom: 12 }}>
          At the Parle Products office in Mumbai, VP and CMO Mayank Shah was
          mid-meeting when his phone started going off. Every brand in India
          posted about Melody within the hour. Then they waited to see what
          Parle would say back. This is that story.
        </p>
      </div>
    </ArtPage>
  );
}

function DossierPage() {
  const DS = {
    wrap: {
      background: PAPER,
      backgroundImage:
        'repeating-linear-gradient(0deg,transparent,transparent 27px,rgba(0,0,0,0.04) 27px,rgba(0,0,0,0.04) 28px)',
      border: '1px solid #b89870',
      padding: '26px 30px',
      position: 'relative',
      fontFamily: "'Special Elite',monospace",
      color: INK,
      boxShadow: '5px 5px 0 rgba(0,0,0,0.4)',
      margin: '24px 0',
    },
    classified: {
      position: 'absolute',
      top: 16,
      right: 18,
      fontSize: 9,
      letterSpacing: 4,
      color: RED,
      border: `2px solid ${RED}`,
      padding: '3px 8px',
      transform: 'rotate(4deg)',
      opacity: 0.9,
    },
    stamp: {
      display: 'inline-block',
      fontFamily: "'Special Elite',monospace",
      fontSize: 11,
      letterSpacing: 4,
      color: RED,
      border: `2.5px solid ${RED}`,
      padding: '4px 11px',
      transform: 'rotate(-5deg)',
      textTransform: 'uppercase',
      marginTop: 11,
      animation: 'stampIn 0.35s 0.7s ease both',
      opacity: 0,
    },
  };
  const Row = ({ k, v }) => (
    <div
      style={{
        display: 'flex',
        gap: 9,
        marginBottom: 7,
        fontSize: 10,
        lineHeight: 1.5,
      }}
    >
      <span
        style={{
          color: '#5a3e28',
          minWidth: 125,
          textTransform: 'uppercase',
          fontSize: 7,
          letterSpacing: 1,
          paddingTop: 2,
          flexShrink: 0,
        }}
      >
        {k}
      </span>
      <span style={{ color: INK }}>{v}</span>
    </div>
  );
  return (
    <ArtPage alt>
      <Eyebrow>Internal Record · 20 May 2026 · 13:07 IST</Eyebrow>
      <ArtHead>
        Operation:
        <br />
        <em style={{ color: GOLD }}>Melody Khao</em>
      </ArtHead>
      <ArtDeck>
        What the war room looked like in the first three hours. Reconstructed
        from internal records and one very telling LinkedIn post from Mayank
        Shah.
      </ArtDeck>
      <div style={DS.wrap}>
        <div style={DS.classified}>CLASSIFIED</div>
        <div
          style={{
            fontSize: 7,
            letterSpacing: 3,
            textTransform: 'uppercase',
            color: '#5a3e28',
            marginBottom: 3,
          }}
        >
          Ministry of Brand Affairs · Internal Memo · Parle Products HQ · Mumbai
        </div>
        <div
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: INK,
            textTransform: 'uppercase',
            letterSpacing: 1,
            marginBottom: 2,
          }}
        >
          Operation: Melody Khao
        </div>
        <div
          style={{
            fontSize: 7,
            color: '#7a5a3a',
            marginBottom: 13,
            paddingBottom: 9,
            borderBottom: '1px solid #b89870',
          }}
        >
          Ref: PKT-2026-001 · Filed: 20 May 2026 · 13:07 IST · Status: ACTIVE ·
          Clearance: Marketing Only
        </div>
        <Row
          k="Incident Type"
          v="Unsolicited Global Brand Placement · Severity: Unprecedented · Exposure: Ongoing"
        />
        <Row
          k="Asset Deployed"
          v="1x Packet, Melody Toffee (₹1 MRP). Zero agency. Zero brief. Zero budget. Absolute zero."
        />
        <Row
          k="Deployed By"
          v="PM Narendra Modi, GoI · Unofficial designation: Best Brand Ambassador We Never Hired"
        />
        <Row
          k="Recipient"
          v={
            <>
              PM Giorgia Meloni, Italy · On-camera reaction: Enthusiastic ·
              Repeat purchase:{' '}
              <span style={{ background: INK, color: INK, padding: '0 3px' }}>
                UNKNOWN
              </span>
            </>
          }
        />
        <Row
          k="Stock Market"
          v={
            <>
              Parle Industries (unrelated, infrastructure) in upper circuit. We
              are{' '}
              <span style={{ background: INK, color: INK, padding: '0 3px' }}>
                UNLISTED
              </span>
              . Unbothered. ₹1.
            </>
          }
        />
        <Row
          k="Quick Commerce"
          v="OOS on Blinkit, Zepto, Instamart across Delhi, Noida, Mumbai, Bengaluru, Gurugram. DO NOT increase prices."
        />
        <Row
          k="Directives"
          v="All hands on deck. Legal on standby. No press release. No price hike. Replies live within the hour. Move."
        />
        <div style={{ marginTop: 14, textAlign: 'right' }}>
          <div style={DS.stamp}>Approved · Marketing HQ</div>
        </div>
      </div>
    </ArtPage>
  );
}

function RepliesPage() {
  return (
    <ArtPage>
      <Eyebrow>Phase I — Reactive Sprint · Week 1</Eyebrow>
      <ArtHead>
        What <em style={{ color: GOLD }}>Unbothered</em>
        <br />
        Looks Like In Practice
      </ArtHead>
      <ArtDeck>
        Ten brands posted about Melody. Only one brand's replies got
        screenshotted, reshared, and taught in classrooms five years later.
      </ArtDeck>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 12,
          marginTop: 20,
        }}
      >
        {tweets.map((t, i) => (
          <div
            key={i}
            style={{
              background: '#15202b',
              border: '1px solid #2f3336',
              borderRadius: 10,
              overflow: 'hidden',
              fontFamily: "-apple-system,'Segoe UI',sans-serif",
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '12px 14px 8px',
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: t.bg,
                  color: t.fg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 11,
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {t.av}
              </div>
              <div>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#e7e9ea',
                    display: 'block',
                    lineHeight: 1.2,
                  }}
                >
                  {t.brand}
                </span>
                <span style={{ fontSize: 10, color: '#555' }}>{t.handle}</span>
              </div>
              <span style={{ marginLeft: 'auto', color: '#555', fontSize: 12 }}>
                ✕
              </span>
            </div>
            <div style={{ fontSize: 9, color: '#555', padding: '0 14px 6px' }}>
              {t.time}
            </div>
            <div
              style={{
                fontSize: 12,
                lineHeight: 1.6,
                color: '#e7e9ea',
                padding: '0 14px 8px',
              }}
            >
              {t.text}
            </div>
            <div
              style={{
                display: 'flex',
                gap: 14,
                fontSize: 10,
                color: '#555',
                padding: '8px 14px',
                borderTop: '1px solid #1f2937',
              }}
            >
              <span>🔁 {t.rt}</span>
              <span>❤️ {t.likes}</span>
            </div>
            <div
              style={{
                background: '#0d1a0d',
                borderTop: '1px solid rgba(200,184,106,0.15)',
                padding: '10px 14px',
                display: 'flex',
                gap: 8,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 2,
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: '#1a2a1a',
                    border: `1px solid ${GOLD}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 10,
                    fontWeight: 700,
                    color: GOLD,
                  }}
                >
                  P
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: GOLD,
                    display: 'block',
                    marginBottom: 2,
                  }}
                >
                  Parle Melody{' '}
                  <span style={{ fontSize: 9, color: '#555', fontWeight: 400 }}>
                    @ParleMelody
                  </span>
                </span>
                <div
                  style={{
                    fontSize: 13,
                    lineHeight: 1.6,
                    color: GOLD,
                    fontWeight: 600,
                    marginBottom: 5,
                  }}
                >
                  {t.reply}
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: 12,
                    fontSize: 9.5,
                    color: '#555',
                  }}
                >
                  <span>🔁 {t.rRt}</span>
                  <span>❤️ {t.rLikes}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ArtPage>
  );
}

function SkitPage() {
  return (
    <ArtPage alt>
      <PhaseTag>Phase I — Activation</PhaseTag>
      <ArtHead>
        The Reel That
        <br />
        <em style={{ color: GOLD }}>Nobody Asked For</em>
      </ArtHead>
      <ArtDeck>
        While the replies were landing, the creative team was already shooting —
        a skit imagining what happened inside South Block the day Modi asked an
        aide to get a Melody for Italy. Shot like a phone reel. 4 crore views in
        72 hours.
      </ArtDeck>
      <div
        style={{
          background: '#0a0a0a',
          borderRadius: 8,
          overflow: 'hidden',
          margin: '24px 0 0',
          aspectRatio: '16/9',
          maxWidth: 640,
          border: '1px solid rgba(240,235,224,0.07)',
          position: 'relative',
          cursor: 'pointer',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            background:
              'linear-gradient(135deg,#111 0%,#1a1a0a 50%,#0a1a0a 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 9,
            padding: 20,
          }}
        >
          <div
            style={{
              fontFamily: "'Special Elite',monospace",
              fontSize: 8,
              letterSpacing: 4,
              color: 'rgba(240,235,224,0.18)',
              textTransform: 'uppercase',
              textAlign: 'center',
            }}
          >
            Parle Melody Originals · Phase I · May 2026
          </div>
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: 'clamp(13px,2vw,20px)',
              fontWeight: 900,
              color: 'rgba(240,235,224,0.52)',
              textAlign: 'center',
              lineHeight: 1.3,
              maxWidth: 320,
            }}
          >
            What happened inside South Block when Modi ji asked for a Melody
          </div>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              background: 'rgba(200,184,106,0.85)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '4px 0',
            }}
          >
            <div
              style={{
                width: 0,
                height: 0,
                borderTop: '9px solid transparent',
                borderBottom: '9px solid transparent',
                borderLeft: `16px solid ${GREEN_DARK}`,
                marginLeft: 3,
              }}
            />
          </div>
          <div
            style={{
              fontFamily: "'Special Elite',monospace",
              fontSize: 8,
              letterSpacing: 4,
              color: 'rgba(240,235,224,0.18)',
              textTransform: 'uppercase',
              textAlign: 'center',
            }}
          >
            Shot on iPhone · No budget · All chaos
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '9px 13px',
            background: 'linear-gradient(transparent,rgba(0,0,0,0.75))',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
          }}
        >
          <span
            style={{
              fontFamily: "'Special Elite',monospace",
              fontSize: 8,
              letterSpacing: 2,
              color: 'rgba(240,235,224,0.4)',
              textTransform: 'uppercase',
            }}
          >
            4.0 Cr views · May 21, 2026
          </span>
          <span
            style={{
              fontFamily: "'Special Elite',monospace",
              fontSize: 8,
              color: 'rgba(240,235,224,0.4)',
              background: 'rgba(0,0,0,0.5)',
              padding: '1px 4px',
              borderRadius: 2,
            }}
          >
            2:34
          </span>
        </div>
      </div>
      <div
        style={{
          background: PAPER,
          backgroundImage:
            'repeating-linear-gradient(0deg,transparent,transparent 27px,rgba(0,0,0,0.04) 27px,rgba(0,0,0,0.04) 28px)',
          border: '1px solid #b89870',
          padding: '30px 40px',
          margin: '18px 0',
          fontFamily: "'Special Elite',monospace",
          color: INK,
          maxWidth: 620,
          boxShadow: '4px 4px 0 rgba(0,0,0,0.3)',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            fontSize: 7,
            letterSpacing: 3,
            color: RED,
            border: `1.5px solid ${RED}`,
            padding: '2px 6px',
            transform: 'rotate(3deg)',
            opacity: 0.85,
          }}
        >
          APPROVED FOR PRODUCTION
        </div>
        <div
          style={{
            fontSize: 12,
            letterSpacing: 2,
            textAlign: 'center',
            textTransform: 'uppercase',
            marginBottom: 3,
          }}
        >
          The Melody Brief
        </div>
        <div
          style={{
            fontSize: 8.5,
            textAlign: 'center',
            color: '#7a5a3a',
            marginBottom: 18,
            paddingBottom: 10,
            borderBottom: '1px solid #b89870',
          }}
        >
          Written by Parle Creative · Draft 1 · Approved same day · Shot same
          day
        </div>
        {[
          { type: 'slug', text: "INT. SOUTH BLOCK — MODI JI'S OFFICE — DAY" },
          {
            type: 'action',
            text: 'A busy government office. Three aides hover nervously. Modi Ji reviews papers for the Italy trip. He looks up.',
          },
          { type: 'char', text: 'MODI JI' },
          { type: 'paren', text: '(casually, not looking up)' },
          {
            type: 'dialogue',
            text: 'Ek kaam karo. Italy ke liye ek packet Melody leke aao.',
          },
          {
            type: 'action',
            text: 'Beat. All three aides look at each other. Long pause.',
          },
          { type: 'char', text: 'AIDE 1' },
          { type: 'paren', text: '(whispering)' },
          { type: 'dialogue', text: 'Melody matlab... woh ₹1 waali toffee?' },
          { type: 'slug', text: 'EXT. LOCAL KIRANA — MOMENTS LATER' },
          {
            type: 'action',
            text: 'A government vehicle pulls up. Aide 3 leaps out in full formals. The kirana uncle looks up from his phone. Unbothered.',
          },
          { type: 'char', text: 'AIDE 3' },
          { type: 'dialogue', text: 'Ek Melody dena. Urgent hai.' },
          { type: 'char', text: 'KIRANA UNCLE' },
          { type: 'paren', text: '(not looking up)' },
          { type: 'dialogue', text: '₹1.' },
          {
            type: 'action',
            text: 'Aide 3 fumbles through his wallet. Only a ₹500 note. He stares at it. Looks at the uncle. Back at the note.',
          },
          { type: 'slug', text: 'INT. SOUTH BLOCK — SECURITY CHECKPOINT' },
          {
            type: 'action',
            text: 'SPG insists on tasting it first. Protocol. He unwraps slowly. Chews. Long, grave pause.',
          },
          { type: 'char', text: 'SPG OFFICER' },
          { type: 'paren', text: '(nodding gravely)' },
          { type: 'dialogue', text: 'Cleared.' },
          {
            type: 'action',
            text: 'SMASH CUT TO: Melody logo. ₹1. Since 1983. Worth every protocol.',
            special: true,
          },
        ].map((l, i) => {
          const s = {
            slug: {
              fontSize: 9.5,
              letterSpacing: 1,
              textTransform: 'uppercase',
              color: INK,
              margin: '14px 0 5px',
            },
            action: {
              fontSize: 10,
              lineHeight: 1.85,
              color: '#2a1e0e',
              marginBottom: 9,
            },
            char: {
              textAlign: 'center',
              fontSize: 9.5,
              letterSpacing: 2,
              textTransform: 'uppercase',
              margin: '11px 0 2px',
            },
            paren: {
              textAlign: 'center',
              fontSize: 9,
              color: '#7a5a3a',
              fontStyle: 'italic',
              marginBottom: 1,
            },
            dialogue: {
              textAlign: 'center',
              fontSize: 10,
              lineHeight: 1.75,
              color: '#2a1e0e',
              padding: '0 50px',
              marginBottom: 3,
            },
          };
          return (
            <div
              key={i}
              style={{
                ...s[l.type],
                ...(l.special ? { color: RED, fontStyle: 'italic' } : {}),
              }}
            >
              {l.text}
            </div>
          );
        })}
      </div>
    </ArtPage>
  );
}

function WorldTourPage() {
  return (
    <div style={{ background: '#000', minHeight: '100vh', paddingTop: 52 }}>
      <div style={{ position: 'relative' }}>
        <img
          src={INSTA_IMG}
          alt="Melody World Tour Instagram"
          style={{ width: '100%', display: 'block' }}
        />
        <div
          style={{
            position: 'absolute',
            top: '38.5%',
            left: 0,
            right: 0,
            height: '61.5%',
            display: 'grid',
            gridTemplateColumns: 'repeat(5,1fr)',
            gridTemplateRows: '1fr 1fr',
            gap: 2,
            padding: '0 2px 2px',
            pointerEvents: 'none',
          }}
        >
          {[
            { c: 'ROME', f: '🇮🇹' },
            { c: 'TOKYO', f: '🇯🇵' },
            { c: 'LAGOS', f: '🇳🇬' },
            { c: 'SEOUL', f: '🇰🇷' },
            { c: 'ISTANBUL', f: '🇹🇷' },
            { c: 'LONDON', f: '🇬🇧' },
            { c: 'BUENOS AIRES', f: '🇦🇷' },
            { c: 'SÃO PAULO', f: '🇧🇷' },
            { c: 'NAIROBI', f: '🇰🇪' },
            { c: 'NEW YORK', f: '🇺🇸' },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                padding: '0 4px 7px',
              }}
            >
              <span
                style={{
                  fontFamily: "'Special Elite',monospace",
                  fontSize: 8,
                  letterSpacing: '1.5px',
                  color: 'rgba(255,255,255,0.95)',
                  textTransform: 'uppercase',
                  background: 'rgba(0,0,0,0.62)',
                  padding: '2px 6px',
                  borderRadius: 2,
                  whiteSpace: 'nowrap',
                  textShadow: '0 1px 3px rgba(0,0,0,1)',
                }}
              >
                {item.f} {item.c}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BrandVoicePage() {
  const IgCard = ({ src, likes, caption, portrait }) => (
    <div
      style={{
        background: '#0a0a0a',
        border: '1px solid #1a1a1a',
        borderRadius: 6,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '9px 11px',
          borderBottom: '1px solid #111',
        }}
      >
        <div
          style={{
            width: 26,
            height: 26,
            borderRadius: '50%',
            background: `linear-gradient(135deg,${GOLD},#8b6914)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 10,
            fontWeight: 700,
            color: GREEN_DARK,
            flexShrink: 0,
          }}
        >
          P
        </div>
        <span
          style={{
            fontFamily: '-apple-system,sans-serif',
            fontSize: 11,
            fontWeight: 600,
            color: '#e7e9ea',
          }}
        >
          parlemelody
        </span>
        <span style={{ marginLeft: 'auto', color: '#555', fontSize: 15 }}>
          ···
        </span>
      </div>
      <div
        style={{
          width: '100%',
          height: portrait ? 300 : 220,
          overflow: 'hidden',
        }}
      >
        {src ? (
          <img
            src={src}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              background: src === FORBES_IMG ? '#f5f0e8' : '#0a0a0a',
            }}
          />
        ) : null}
      </div>
      <div style={{ padding: '7px 11px 11px' }}>
        <div
          style={{
            fontFamily: '-apple-system,sans-serif',
            fontSize: 10,
            fontWeight: 700,
            color: '#e7e9ea',
            marginBottom: 3,
          }}
        >
          {likes} likes
        </div>
        <div
          style={{
            fontFamily: '-apple-system,sans-serif',
            fontSize: 10,
            lineHeight: 1.5,
            color: '#888',
          }}
        >
          <b style={{ color: '#e7e9ea' }}>parlemelody</b> {caption}
        </div>
      </div>
    </div>
  );

  const MichelinCard = () => (
    <div
      style={{
        background: '#0a0a0a',
        border: '1px solid #1a1a1a',
        borderRadius: 6,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '9px 11px',
          borderBottom: '1px solid #111',
        }}
      >
        <div
          style={{
            width: 26,
            height: 26,
            borderRadius: '50%',
            background: `linear-gradient(135deg,${GOLD},#8b6914)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 10,
            fontWeight: 700,
            color: GREEN_DARK,
            flexShrink: 0,
          }}
        >
          P
        </div>
        <span
          style={{
            fontFamily: '-apple-system,sans-serif',
            fontSize: 11,
            fontWeight: 600,
            color: '#e7e9ea',
          }}
        >
          parlemelody
        </span>
        <span style={{ marginLeft: 'auto', color: '#555', fontSize: 15 }}>
          ···
        </span>
      </div>
      <div
        style={{
          width: '100%',
          height: 220,
          overflow: 'hidden',
          background: PAPER,
          backgroundImage:
            'repeating-linear-gradient(0deg,transparent,transparent 23px,rgba(0,0,0,0.04) 23px,rgba(0,0,0,0.04) 24px)',
          padding: 14,
          fontFamily: "'Special Elite',monospace",
          color: INK,
        }}
      >
        <div
          style={{
            fontSize: 11,
            textAlign: 'center',
            color: '#8b6914',
            marginBottom: 2,
          }}
        >
          ★ ★ ★
        </div>
        <div
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: 11,
            fontWeight: 900,
            textAlign: 'center',
            color: INK,
            marginBottom: 7,
            paddingBottom: 5,
            borderBottom: '1px solid #b89870',
          }}
        >
          Table For Two World Leaders
        </div>
        {[
          {
            n: 'Amuse-bouche',
            d: 'Nostalgia, served cold. ₹1 MRP.',
            p: 'Complimentary',
          },
          { n: 'Entrée', d: 'Market disruption, hint of kirana dust', p: '₹0' },
          {
            n: '★ Dessert',
            d: 'Melody toffee, aged 1983. Pairs with geopolitics.',
            p: '₹1',
            hl: true,
          },
          {
            n: 'Digestif',
            d: 'OOS notification. Served warm.',
            p: 'Priceless',
          },
        ].map((r, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 8,
              padding: '3px 0',
              borderBottom: '1px dotted #c4a882',
              gap: 3,
              ...(r.hl
                ? {
                    background: 'rgba(139,26,26,0.1)',
                    paddingLeft: 3,
                    borderLeft: `2px solid ${RED}`,
                  }
                : {}),
            }}
          >
            <span style={{ color: '#2a1e0e', flexShrink: 0 }}>{r.n}</span>
            <span
              style={{
                color: '#7a5a3a',
                fontStyle: 'italic',
                fontSize: 7,
                flex: 1,
                padding: '0 3px',
              }}
            >
              {r.d}
            </span>
            <span style={{ color: '#5a3e28', fontWeight: 700, flexShrink: 0 }}>
              {r.p}
            </span>
          </div>
        ))}
      </div>
      <div style={{ padding: '7px 11px 11px' }}>
        <div
          style={{
            fontFamily: '-apple-system,sans-serif',
            fontSize: 10,
            fontWeight: 700,
            color: '#e7e9ea',
            marginBottom: 3,
          }}
        >
          2,31,489 likes
        </div>
        <div
          style={{
            fontFamily: '-apple-system,sans-serif',
            fontSize: 10,
            lineHeight: 1.5,
            color: '#888',
          }}
        >
          <b style={{ color: '#e7e9ea' }}>parlemelody</b> The tasting menu. ₹1.
          Since 1983. Waise humne kisi ko invite nahi kiya tha.
        </div>
      </div>
    </div>
  );

  const VelvetCard = () => (
    <div
      style={{
        background: '#0a0a0a',
        border: '1px solid #1a1a1a',
        borderRadius: 6,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '9px 11px',
          borderBottom: '1px solid #111',
        }}
      >
        <div
          style={{
            width: 26,
            height: 26,
            borderRadius: '50%',
            background: `linear-gradient(135deg,${GOLD},#8b6914)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 10,
            fontWeight: 700,
            color: GREEN_DARK,
            flexShrink: 0,
          }}
        >
          P
        </div>
        <span
          style={{
            fontFamily: '-apple-system,sans-serif',
            fontSize: 11,
            fontWeight: 600,
            color: '#e7e9ea',
          }}
        >
          parlemelody
        </span>
        <span style={{ marginLeft: 'auto', color: '#555', fontSize: 15 }}>
          ···
        </span>
      </div>
      <div
        style={{
          width: '100%',
          height: 220,
          background: 'linear-gradient(135deg,#0a0a0a,#1a1a0a)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: 8,
          padding: 16,
        }}
      >
        <div
          style={{
            width: 60,
            height: 38,
            background: 'linear-gradient(135deg,#1a0a0a,#2a1a1a)',
            border: '1px solid rgba(200,184,106,0.3)',
            borderRadius: 3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: -16,
              left: -1,
              right: -1,
              height: 18,
              background: 'linear-gradient(135deg,#2a0a0a,#3a1a1a)',
              border: '1px solid rgba(200,184,106,0.3)',
              borderRadius: '3px 3px 0 0',
            }}
          />
          🍫
        </div>
        <div
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: 10,
            fontStyle: 'italic',
            color: 'rgba(200,184,106,0.65)',
            textAlign: 'center',
            lineHeight: 1.5,
          }}
        >
          An experience.
          <br />A legacy.
          <br />A toffee.
        </div>
        <div
          style={{
            fontFamily: "'Special Elite',monospace",
            fontSize: 8,
            letterSpacing: 3,
            color: 'rgba(240,235,224,0.22)',
            textTransform: 'uppercase',
          }}
        >
          ₹ 1 · M R P
        </div>
      </div>
      <div style={{ padding: '7px 11px 11px' }}>
        <div
          style={{
            fontFamily: '-apple-system,sans-serif',
            fontSize: 10,
            fontWeight: 700,
            color: '#e7e9ea',
            marginBottom: 3,
          }}
        >
          3,44,201 likes
        </div>
        <div
          style={{
            fontFamily: '-apple-system,sans-serif',
            fontSize: 10,
            lineHeight: 1.5,
            color: '#888',
          }}
        >
          <b style={{ color: '#e7e9ea' }}>parlemelody</b> Unboxing the finest.
          Humne bhi soch ke dekha — we just make toffee. ✨
        </div>
      </div>
    </div>
  );

  return (
    <ArtPage alt>
      <ArtHead>
        The Accidental
        <br />
        <em style={{ color: GOLD }}>Icon Settles In</em>
      </ArtHead>
      <ArtDeck>
        Melody started showing up in places a ₹1 toffee had no business being —
        Forbes covers, red carpets, luxury flat lays. Always posted
        straight-faced. The caption always ended the same way.
      </ArtDeck>
      <div
        style={{ display: 'flex', flexDirection: 'column', margin: '20px 0' }}
      >
        {ubLines.map((l, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              borderBottom: '1px solid rgba(240,235,224,0.07)',
              padding: '11px 0',
            }}
          >
            <span
              style={{
                fontStyle: 'italic',
                fontSize: 10.5,
                color: 'rgba(240,235,224,0.3)',
                flex: 1,
                paddingRight: 18,
                borderRight: '1px solid rgba(240,235,224,0.07)',
              }}
            >
              {l.trigger}
            </span>
            <span
              style={{
                fontSize: 13,
                color: 'rgba(200,184,106,0.3)',
                padding: '0 14px',
                flexShrink: 0,
              }}
            >
              →
            </span>
            <span
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: 13.5,
                fontWeight: 700,
                color: GOLD,
                flex: 1,
                paddingLeft: 18,
              }}
            >
              {l.response}
            </span>
          </div>
        ))}
      </div>
      <div
        style={{
          fontSize: 8,
          fontFamily: "'Special Elite',monospace",
          letterSpacing: 3,
          color: 'rgba(240,235,224,0.26)',
          textTransform: 'uppercase',
          marginBottom: 16,
        }}
      >
        The Absurdist Placements — shot beautifully, posted straight-faced
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2,1fr)',
          gap: 12,
        }}
      >
        <MichelinCard />
        <VelvetCard />
        <IgCard
          src={FORBES_IMG}
          likes="4,12,889"
          caption="We didn't ask to be on the cover. We just make toffee. 🍫 #Melody"
          portrait={true}
        />
        <IgCard
          src={CARPET_IMG}
          likes="8,91,204"
          caption="We got invited to the red carpet. We don't know why. We just make toffee. 🍫"
          portrait={true}
        />
      </div>
    </ArtPage>
  );
}

function ResultsPage({ c100, c340 }) {
  return (
    <ArtPage>
      <Eyebrow>Filed from 2031 · Five years on</Eyebrow>
      <ArtHead>
        The Returns On
        <br />
        <em style={{ color: GOLD }}>One Packet of Toffee</em>
      </ArtHead>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: 1,
          background: 'rgba(240,235,224,0.06)',
          margin: '24px 0',
        }}
      >
        {[
          { n: `${c100}M+`, l: 'Views · First 24hrs' },
          { n: '₹0', l: 'Phase I media spend' },
          { n: '10', l: 'Countries · World Tour' },
          { n: `+${c340}%`, l: 'Italy export growth' },
        ].map((m, i) => (
          <div
            key={i}
            style={{
              background: GREEN,
              padding: '22px 14px',
              textAlign: 'center',
            }}
          >
            <span
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: 34,
                fontWeight: 900,
                color: GOLD,
                lineHeight: 1,
                display: 'block',
                marginBottom: 5,
              }}
            >
              {m.n}
            </span>
            <div
              style={{
                fontFamily: "'Special Elite',monospace",
                fontSize: 7,
                letterSpacing: 2,
                color: 'rgba(240,235,224,0.26)',
                textTransform: 'uppercase',
              }}
            >
              {m.l}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 10,
          margin: '22px 0',
        }}
      >
        {[
          {
            l: 'Quick Commerce',
            s: 'OOS',
            c: 'Sold out on Blinkit, Zepto, Instamart nationwide within hours. Reply: Sorry. Diplomatic emergency.',
          },
          {
            l: 'Most Screenshotted Reply',
            s: '4.1L',
            c: 'Sorry. Diplomatic emergency. to Swiggy Instamart. Most-shared brand reply of 2026.',
          },
          {
            l: 'World Tour Top Episode',
            s: '2.8 Cr',
            c: 'Tokyo. A woman says it tastes like something she had before. She had not. The internet cried.',
          },
          {
            l: 'Cultural Legacy',
            s: 'WJMt',
            c: 'We just make toffee became shorthand in Indian marketing for effortless composure under attention.',
          },
        ].map((r, i) => (
          <div
            key={i}
            style={{
              padding: 16,
              border: '1px solid rgba(240,235,224,0.08)',
              borderTop: `2px solid ${GOLD}`,
            }}
          >
            <div
              style={{
                fontFamily: "'Special Elite',monospace",
                fontSize: 7.5,
                letterSpacing: 3,
                color: 'rgba(240,235,224,0.26)',
                textTransform: 'uppercase',
                marginBottom: 7,
              }}
            >
              {r.l}
            </div>
            <div
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: 28,
                fontWeight: 900,
                color: GOLD,
                lineHeight: 1,
                marginBottom: 4,
              }}
            >
              {r.s}
            </div>
            <div
              style={{
                fontSize: 10,
                lineHeight: 1.65,
                color: 'rgba(240,235,224,0.42)',
                fontStyle: 'italic',
              }}
            >
              {r.c}
            </div>
          </div>
        ))}
      </div>
    </ArtPage>
  );
}

function LessonsPage() {
  const lessons = [
    {
      n: 'Lesson 01',
      t: 'Speed over polish. Always.',
      b: "The first 72 hours of a viral moment belong to whoever moves fastest. Parle's replies were live within the hour. The PMO skit was shot and posted within a day. Rough and fast beats beautiful and late every single time. Your brand guidelines can wait.",
    },
    {
      n: 'Lesson 02',
      t: 'Nostalgia is a trigger, not a strategy.',
      b: "GenZ didn't discover Melody. They remembered it. The campaign succeeded because it understood this distinction. You never forgot us works because it's true. Don't run a nostalgia campaign for a brand people have genuinely forgotten — that's sadness with a color palette.",
    },
    {
      n: 'Lesson 03',
      t: 'Your price point is not your ceiling.',
      b: "₹1. A Michelin menu. A velvet unboxing. A Forbes cover. The absurdist placements only worked because the brand committed completely. Your product's price tag has nothing to do with the size of your cultural ambition. Act like you belong everywhere. You might start to.",
    },
    {
      n: 'Lesson 04',
      t: "The catchphrase you don't plan is the only one that lasts.",
      b: 'We just make toffee was never a campaign line. It was a tone, lived consistently for six months, until the internet named it. Show up the same way every time and wait for someone to notice the pattern. Someone always does.',
    },
  ];
  return (
    <ArtPage alt>
      <ArtHead>
        The Brief Was
        <br />
        <em style={{ color: GOLD }}>Never Written</em>
      </ArtHead>
      <ArtDeck>
        Five years on, the Melody moment is taught in marketing classrooms as a
        case study in reactive clarity. Here is what they don't always teach
        alongside it.
      </ArtDeck>
      {lessons.map((l, i) => (
        <div
          key={i}
          style={{ background: GOLD, padding: '24px 28px', margin: '10px 0' }}
        >
          <div
            style={{
              fontFamily: "'Special Elite',monospace",
              fontSize: 7.5,
              letterSpacing: 3,
              color: 'rgba(26,18,8,0.38)',
              textTransform: 'uppercase',
              marginBottom: 4,
            }}
          >
            {l.n}
          </div>
          <div
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: 17,
              fontWeight: 900,
              color: INK,
              marginBottom: 7,
            }}
          >
            {l.t}
          </div>
          <div
            style={{
              fontSize: 11.5,
              lineHeight: 1.75,
              color: 'rgba(26,18,8,0.66)',
            }}
          >
            {l.b}
          </div>
        </div>
      ))}
      <div
        style={{
          background: GREEN_DARK,
          padding: '20px 0',
          marginTop: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: 22,
            fontWeight: 900,
            color: 'rgba(240,235,224,0.16)',
            letterSpacing: -1,
            textTransform: 'uppercase',
          }}
        >
          Unsolicited
        </div>
        <div
          style={{
            fontFamily: "'Special Elite',monospace",
            fontSize: 7.5,
            letterSpacing: 2,
            color: 'rgba(240,235,224,0.18)',
            textAlign: 'right',
            textTransform: 'uppercase',
            lineHeight: 2,
          }}
        >
          By Hansika Bansal · Chief Marketing Archaeologist
          <br />
          Issue 001 · The Accidental Icon · Filed 2031
        </div>
      </div>
    </ArtPage>
  );
}
