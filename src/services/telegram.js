// =============================================
// Telegram Bot Notification Service
// =============================================
// Har bir seans to'xtaganda, bot orqali Telegram'ga
// chiroyli xabar yuboradi.

const BOT_TOKEN = import.meta.env.VITE_TG_BOT_TOKEN
const CHAT_IDS = [
  import.meta.env.VITE_TG_CHAT_ID_1,
  import.meta.env.VITE_TG_CHAT_ID_2
].filter(Boolean)

const TELEGRAM_API = `https://api.telegram.org/bot${BOT_TOKEN}`

// Format number as UZS currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('uz-UZ').format(Math.round(amount))
}

// Format seconds to HH:MM:SS
const formatTime = (totalSeconds) => {
  const h = Math.floor(totalSeconds / 3600).toString().padStart(2, '0')
  const m = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0')
  const s = (totalSeconds % 60).toString().padStart(2, '0')
  return `${h}:${m}:${s}`
}

// Console type emoji mapper
const typeEmoji = {
  PS5: '🟡',
  PS4: '🔴',
  PS3: '🟢'
}

/**
 * Sends a session receipt notification to all configured Telegram chat IDs
 * @param {Object} ps - Playstation session object
 * @param {number} playCost - Cost of the gaming session
 * @param {number} snacksCost - Cost of snacks ordered
 */
export const sendSessionEndNotification = async (ps, playCost, snacksCost) => {
  if (!BOT_TOKEN || CHAT_IDS.length === 0) {
    console.warn('Telegram: BOT_TOKEN yoki CHAT_ID sozlanmagan.')
    return
  }

  const totalCost = playCost + snacksCost
  const emoji = typeEmoji[ps.type] || '🎮'
  const now = new Date().toLocaleTimeString('uz-UZ', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })

  // Build snacks detail lines
  let snacksDetail = ''
  if (ps.snacks && ps.snacks.length > 0) {
    snacksDetail = ps.snacks
      .map(s => `    • ${s.qty}x ${s.name} → ${formatCurrency(s.price * s.qty)} UZS`)
      .join('\n')
    snacksDetail = `\n🛒 *Do'kondan xaridlar:*\n${snacksDetail}`
  }

  const message = `
${emoji} *${ps.name} — SEANS YAKUNLANDI*
━━━━━━━━━━━━━━━━━━━━
🕐 *O'yin vaqti:*   \`${formatTime(ps.elapsedSeconds)}\`
💰 *O'yin narxi:*   \`${formatCurrency(playCost)} UZS\`${snacksDetail}
━━━━━━━━━━━━━━━━━━━━
💵 *JAMI TO'LOV:*   \`${formatCurrency(totalCost)} UZS\`
━━━━━━━━━━━━━━━━━━━━
🕓 _Vaqt: ${now}_
  `.trim()

  // Send to all configured chat IDs
  for (const chatId of CHAT_IDS) {
    try {
      await fetch(`${TELEGRAM_API}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: 'Markdown'
        })
      })
    } catch (err) {
      console.error(`Telegram xabar yuborishda xato (chat ${chatId}):`, err)
    }
  }
}

/**
 * Sends a test notification to verify bot is working
 */
export const sendTestNotification = async () => {
  if (!BOT_TOKEN || CHAT_IDS.length === 0) {
    return { success: false, error: 'Token yoki Chat ID sozlanmagan.' }
  }

  const message = `
✅ *Playstation99 GameZone ERP*
━━━━━━━━━━━━━━━━━━━━
🤖 Bot muvaffaqiyatli ulandi\\!
📱 Endi barcha seans yakunlari shu yerga xabar sifatida keladi\\.
━━━━━━━━━━━━━━━━━━━━
  `.trim()

  try {
    const responses = await Promise.all(
      CHAT_IDS.map(chatId =>
        fetch(`${TELEGRAM_API}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: 'MarkdownV2'
          })
        }).then(r => r.json())
      )
    )
    const allOk = responses.every(r => r.ok)
    return { success: allOk, responses }
  } catch (err) {
    return { success: false, error: err.message }
  }
}
