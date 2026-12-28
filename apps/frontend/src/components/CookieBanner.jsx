import { useState, useEffect } from 'react'

// Compact bottom bar. z-index 70 sits above page chrome (arcade bottom nav
// 60 / topbar 70) but below every sheet/modal layer (arcade scrim 80, sheet
// 90, login 130, GameModal 8000), so an open sheet's Play Now is never
// covered or blocked by the banner. The wrap itself takes no pointer
// events; only the bar does. No body padding: the arcade wrap already
// reserves 104px at the bottom, and body padding would leave a white strip
// under the dark pages.
const CSS = `
.cb-wrap{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:70;width:min(680px,calc(100vw - 20px));font-family:'DM Sans',sans-serif;pointer-events:none}
.cb-inner{pointer-events:auto;display:flex;align-items:center;gap:12px;padding:10px 12px 10px 16px;border-radius:20px;background:rgba(10,6,26,.94);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(192,64,255,.22);box-shadow:0 18px 44px rgba(0,0,0,.5)}
.cb-icon{flex-shrink:0;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;color:#f5c842;background:rgba(245,200,66,.12);border:1px solid rgba(245,200,66,.35)}.cb-icon svg{width:17px;height:17px}
.cb-text{flex:1;min-width:0;font-size:12.5px;line-height:1.45;color:rgba(255,255,255,.82);margin:0}
.cb-text a{color:#c040ff;font-weight:700;text-decoration:underline}
.cb-text a:hover{color:#fff}
.cb-btns{display:flex;gap:8px;flex-shrink:0}
.cb-accept{padding:8px 16px;border-radius:999px;border:none;background:linear-gradient(135deg,#a71ffb,#610497);box-shadow:0 8px 22px rgba(146,16,246,.5);color:#fff;font-family:inherit;font-weight:800;font-size:13px;cursor:pointer;transition:.25s;white-space:nowrap}
.cb-accept:hover{transform:translateY(-1px)}
.cb-decline{padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.3);background:transparent;color:#fff;font-family:inherit;font-weight:700;font-size:13px;cursor:pointer;transition:.25s;white-space:nowrap}
.cb-decline:hover{border-color:#c040ff;background:rgba(146,16,246,.2)}
@media(max-width:767px){
  .cb-inner{gap:10px;padding:9px 10px 9px 14px;border-radius:18px}
  .cb-icon{display:none}
  .cb-text{font-size:12px;line-height:1.4}
  .cb-btns{flex-direction:column;gap:6px}
  .cb-accept,.cb-decline{padding:7px 14px;font-size:12.5px}
}
`

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Never show inside the GameModal iframe — the parent page owns cookie consent
    if (window.self !== window.top) return
    const consent = localStorage.getItem('pg_cookie_consent')
    if (!consent) setVisible(true)
  }, [])

  const handleAccept = () => {
    localStorage.setItem('pg_cookie_consent', 'accepted')
    setVisible(false)
  }

  const handleDecline = () => {
    localStorage.setItem('pg_cookie_consent', 'declined')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <>
      <style>{CSS}</style>
      <div className="cb-wrap">
        <div className="cb-inner" role="region" aria-label="Cookie consent">
          <span className="cb-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21.5 12.6A9.5 9.5 0 1 1 11.4 2.5a3.5 3.5 0 0 0 3.4 4.4 3.5 3.5 0 0 0 3.5 3.4c1.2 0 2.3.8 3.2 2.3z"/><circle cx="8.5" cy="10" r=".6" fill="currentColor"/><circle cx="12" cy="15.5" r=".6" fill="currentColor"/><circle cx="7" cy="15" r=".6" fill="currentColor"/></svg></span>
          <p className="cb-text">
            We use cookies to improve your experience and personalise content.
            Read our <a href="/privacy">Privacy Policy</a> for details.
          </p>
          <div className="cb-btns">
            <button className="cb-decline" onClick={handleDecline}>Decline</button>
            <button className="cb-accept" onClick={handleAccept}>Accept All</button>
          </div>
        </div>
      </div>
    </>
  )
}
