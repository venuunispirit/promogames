// Quiz-specific thank-you phase behavior, kept inside the quiz game module.

export const quizCompletionModalEnabled = (s) =>
  s?.show_completion_modal !== 0 && s?.show_completion_modal !== false

export const quizShouldSkipGuestAuth = (game) => game?.category === 'quiz'

export function quizSubmitRedirect({ redirectUrl, game }) {
  return redirectUrl || game?.redirect_url || null
}

export function QuizThankYouVoucher({ s = {}, voucher, playerName = '', gameName = '', score = '', total = '' }) {
  if (!(Number(s.voucher_offers_enabled) === 1 && Number(s.voucher_show_on_thank_you) === 1 && voucher)) return null
  if (s.voucher_html) {
    return (
      <div
        style={{ margin: '0 auto 14px', width: '100%', maxWidth: 320, borderRadius: 20, overflow: 'hidden', boxShadow: '0 8px 30px rgba(0,0,0,0.08)' }}
        dangerouslySetInnerHTML={{ __html: String(s.voucher_html)
          .replace(/\{\{voucher\}\}/g, String(voucher))
          .replace(/\{\{name\}\}/g, playerName)
          .replace(/\{\{player_name\}\}/g, playerName)
          .replace(/\{\{game_name\}\}/g, gameName)
          .replace(/\{\{score\}\}/g, String(score || ''))
          .replace(/\{\{total\}\}/g, String(total || '')) }}
      />
    )
  }
  return (
    <div style={{
      background: 'linear-gradient(135deg, #ffffff, #f0fdf4)',
      borderRadius: 20, padding: '14px 18px', margin: '0 auto 14px',
      width: '100%', maxWidth: 280,
      border: '1.5px solid #16a34a55',
      boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
    }}>
      <p style={{
        margin: '0 0 8px', fontSize: '0.7rem', fontWeight: 700,
        color: s.thankyou_subtitle_color || '#6b7280',
        textTransform: 'uppercase', letterSpacing: '0.08em',
      }}>Voucher Reward</p>
      <div style={{
        fontFamily: "'DM Mono', monospace, sans-serif", fontSize: '1.35rem', fontWeight: 800,
        letterSpacing: '0.14em', color: '#1a1a2e',
        background: '#fff', border: '1.5px dashed #16a34a55',
        borderRadius: 10, padding: '8px 14px', textAlign: 'center',
      }}>
        {voucher}
      </div>
      <p style={{
        margin: '10px 0 0', fontSize: '0.85rem', fontWeight: 600,
        color: s.thankyou_subtitle_color || '#6b7280', textAlign: 'center',
      }}>
        {(s.voucher_message || 'You have won {{voucher}}!').replace(/\{\{voucher\}\}/g, String(voucher))}
      </p>
    </div>
  )
}

export function QuizThankYouCloseButton({ onClick, s = {}, ff }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: '100%',
        marginTop: 10,
        background: 'transparent',
        color: s.close_button_text_color || '#6b7280',
        border: 'none',
        padding: '10px 20px',
        borderRadius: 14,
        fontSize: 15,
        fontWeight: 600,
        cursor: 'pointer',
        fontFamily: ff,
        touchAction: 'manipulation',
      }}>
      {s.close_button_text || 'Close'}
    </button>
  )
}
