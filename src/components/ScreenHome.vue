<template>
  <div class="screen-home animate-fade-in">
    <!-- Header -->
    <header class="app-header">
      <div class="header-left">
        <span class="header-icon">🕹️</span>
        <div>
          <h1 class="header-title">GameZone Controller</h1>
          <p class="header-subtitle">{{ currentDate }}</p>
        </div>
      </div>
    </header>

    <!-- Status Counter -->
    <section class="status-summary">
      <div class="summary-badge">
        <span class="status-dot active-dot"></span>
        <span>Faol: {{ activeCount }}</span>
        <span class="divider">|</span>
        <span class="status-dot empty-dot"></span>
        <span>Bo'sh: {{ emptyCount }}</span>
      </div>
      <button @click="quickActionOpen = true" class="btn-quick-actions-trigger" title="Tezkor Boshqaruv">
        ⚡ Tezkor
      </button>
    </section>

    <!-- Consoles Grid -->
    <!-- Consoles Grid (Premium Dark Dashboard) -->
    <main class="console-grid">
      <div 
        v-for="ps in state.playstations" 
        :key="ps.id"
        class="premium-console-card"
        :class="ps.status === 'active' ? 'card-active' : 'card-empty'"
        :style="{ 
          '--accent-color': getConsoleAccent(ps).color,
          '--accent-rgb': getConsoleAccent(ps).rgb
        }"
      >
        <!-- RIGHT 50%: The Image & Glow Blend -->
        <div class="card-art-zone">
           <div class="circuit-bg"></div>
           <img :src="getConsoleImage(ps.type)" :alt="ps.type" class="console-img" />
           <div class="cyber-glow"></div>
        </div>

        <!-- Options Dots -->
        <span class="options-dots">•••</span>

        <!-- LEFT 60%: UI Content -->
        <div class="card-content-zone">
          <div class="card-header-top">
             <h2 class="console-title">{{ ps.name }}</h2>
             <span class="console-subtitle">{{ ps.type }}</span>
          </div>

          <!-- Empty State -->
          <template v-if="ps.status === 'empty'">
            <div class="status-badge empty-badge">
              <span class="glow-dot"></span>
              <span>TAYYOR / BO'SH</span>
            </div>

            <div class="tariff-row">
              <span class="tariff-lbl">Tarif</span>
              <span class="tariff-val">{{ formatCurrency(getRateForType(ps.type)) }} UZS/soat</span>
            </div>

            <div class="time-selector">
              <button 
                @click="setQuickMode(ps.id, null)" 
                class="time-btn" 
                :class="{ active: selectedModes[ps.id] === null }"
              >Open Time</button>
              <button 
                @click="setQuickMode(ps.id, 60)" 
                class="time-btn" 
                :class="{ active: selectedModes[ps.id] === 60 }"
              >1 soat</button>
              <button 
                @click="setQuickMode(ps.id, 120)" 
                class="time-btn" 
                :class="{ active: selectedModes[ps.id] === 120 }"
              >2 soat</button>
            </div>

            <button @click="startQuickSession(ps.id)" class="btn-primary-start">
              <span class="start-icon">▶</span>
              <span>Start seans</span>
            </button>
          </template>

          <!-- Active State -->
          <template v-else>
            <div class="status-badge active-badge">
              <span class="glow-dot active-dot-color"></span>
              <span>🕹️ FAOL</span>
              <span class="limit-lbl" v-if="ps.timeLimitMinutes">| Limitli</span>
            </div>

            <div class="active-timer">
               <div class="timer-digits">
                 <span class="digits-main">{{ getSplitTime(ps).main }}</span>
                 <span class="digits-sec">{{ getSplitTime(ps).sec }}</span>
               </div>
               <div class="timer-lbl">{{ ps.timeLimitMinutes ? 'Qolgan vaqt' : 'O\'ynalmoqda' }}</div>
            </div>

            <!-- Glowing Neon Progress Bar -->
            <div class="progress-bar-container">
              <div 
                class="progress-bar-fill"
                :style="{ width: getProgressPercent(ps) + '%' }"
                :class="{ 'pulse-bar': !ps.timeLimitMinutes }"
              ></div>
            </div>

            <div class="tariff-row active-cost-row">
              <span class="tariff-lbl">Joriy hisob:</span>
              <span class="tariff-val text-accent">{{ formatCurrency(getSessionCost(ps)) }} UZS</span>
            </div>

            <!-- Attached snacks -->
            <div class="attached-snacks mt-1">
              <div v-if="ps.snacks.length > 0" class="snacks-list">
                <span 
                  v-for="snack in ps.snacks" 
                  :key="snack.id" 
                  class="snack-tag"
                >
                  {{ getSnackEmoji(snack.name) }} {{ snack.qty }}x
                </span>
              </div>
            </div>

            <div class="active-actions mt-auto">
              <button @click="handleStopClick(ps)" class="btn-action-stop">
                <span>■ Stop</span>
              </button>
              <button @click="goToShopForConsole(ps.id)" class="btn-action-shop">
                <span>🛒 Do'kon</span>
              </button>
            </div>
            
            <div v-if="isEndingSoon(ps)" class="alert-tooltip animate-pulse-glow">
              ⚠️ Vaqt tugayapti!
            </div>
          </template>
        </div>
      </div>
    </main>

    <!-- QUICK ACTION BOTTOM SHEET -->
    <div v-if="quickActionOpen" class="quick-action-backdrop animate-fade-in" @click.self="quickActionOpen = false">
      <div class="quick-action-sheet animate-slide-up">
        <div class="sheet-header">
          <h3 class="sheet-title">⚡ Tezkor Boshqaruv</h3>
          <button @click="quickActionOpen = false" class="sheet-close">&times;</button>
        </div>
        <div class="sheet-body">
          <div class="sheet-section-title">Konsol holatlari:</div>
          <div class="quick-console-list">
            <div v-for="ps in state.playstations" :key="ps.id" class="quick-ps-row">
              <span class="quick-ps-name">{{ ps.name }} ({{ ps.type }})</span>
              <span v-if="ps.status === 'active'" class="quick-ps-status active">FAOL</span>
              <span v-else class="quick-ps-status ready">BO'SH</span>
              
              <button 
                v-if="ps.status === 'active'" 
                @click="quickStop(ps)" 
                class="quick-action-btn stop"
              >
                Stop
              </button>
              <button 
                v-else 
                @click="quickStart(ps.id)" 
                class="quick-action-btn start"
              >
                Start
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- CUSTOM RECEIPT / STOP SESSION MODAL -->
    <div v-if="stopModal.show" class="modal-backdrop animate-fade-in" @click.self="closeStopModal">
      <div class="receipt-modal-card animate-slide-up">
        <!-- Close button -->
        <button @click="closeStopModal" class="close-receipt-btn">×</button>
        
        <div class="receipt-header">
          <div class="receipt-badge" :style="{ color: stopModal.accent.color, borderColor: stopModal.accent.color }">
            {{ stopModal.ps.type }} SEANSI YAKUNLANDI
          </div>
          <h2 class="receipt-title">🧾 To'lov Kvitansiyasi</h2>
          <p class="receipt-subtitle">{{ stopModal.ps.name }} konsoli bo'shatildi</p>
        </div>

        <div class="receipt-divider"></div>

        <div class="receipt-body">
          <!-- Session timing details -->
          <div class="receipt-meta-grid">
            <div class="meta-item">
              <span class="meta-label">Boshlanish vaqti</span>
              <span class="meta-value">{{ formatTimeOnly(stopModal.ps.startTime) }}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Umumiy o'yin vaqti</span>
              <span class="meta-value highlight-val">{{ formatTime(stopModal.ps.elapsedSeconds) }}</span>
            </div>
          </div>

          <!-- Detailed billing breakdown -->
          <div class="billing-details">
            <div class="billing-row">
              <span class="row-label">
                <span class="row-dot" :style="{ backgroundColor: stopModal.accent.color }"></span>
                O'yin vaqti narxi
              </span>
              <span class="row-value">{{ formatCurrency(stopModal.playCost) }} UZS</span>
            </div>

            <div class="billing-row">
              <span class="row-label">
                <span class="row-dot" style="background-color: #F97316;"></span>
                Do'kondan xaridlar
              </span>
              <span class="row-value">{{ formatCurrency(stopModal.snacksCost) }} UZS</span>
            </div>

            <!-- Consumed snacks itemization -->
            <div v-if="stopModal.ps.snacks.length > 0" class="snacks-itemization-box">
              <div 
                v-for="snack in stopModal.ps.snacks" 
                :key="snack.id"
                class="snack-item-row"
              >
                <span class="snack-item-name">{{ getSnackEmoji(snack.name) }} {{ snack.qty }}x {{ snack.name }}</span>
                <span class="snack-item-cost">{{ formatCurrency(snack.price * snack.qty) }} UZS</span>
              </div>
            </div>
          </div>

          <div class="receipt-divider"></div>

          <!-- Total Due -->
          <div class="receipt-total-section">
            <div class="total-row">
              <span class="total-lbl">JAMI TO'LOV:</span>
              <span class="total-val" :style="{ color: stopModal.accent.color }">
                {{ formatCurrency(stopModal.totalCost) }} UZS
              </span>
            </div>
          </div>

          <p class="receipt-question">⚠️ Ushbu konsol vaqtini to'xtatib, holatini BO'SHga o'tkazamizmi?</p>
        </div>

        <div class="receipt-actions">
          <button @click="closeStopModal" class="btn-receipt btn-receipt-cancel">Bekor qilish</button>
          <button 
            @click="confirmStopSession" 
            class="btn-receipt btn-receipt-confirm"
            :style="{ 
              backgroundColor: stopModal.accent.color,
              boxShadow: '0 4px 14px rgba(' + stopModal.accent.rgb + ', 0.3)'
            }"
          >
            Ha, vaqtni o'chirish
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, reactive } from 'vue'
import { useAppStore } from '../store/AppStore'

export default {
  name: 'ScreenHome',
  emits: ['navigate'],
  setup(props, { emit }) {
    const { state, activeCount, emptyCount, getRateForType, getSessionCost, startSession, stopSession } = useAppStore()

    const quickActionOpen = ref(false)

    // Temporary local selection for console quick start
    const selectedModes = reactive({
      ps5_02: null,
      ps4_01: null
    })

    // Custom receipt modal state
    const stopModal = reactive({
      show: false,
      ps: null,
      playCost: 0,
      snacksCost: 0,
      totalCost: 0,
      accent: { color: '', rgb: '' }
    })

    const currentDate = computed(() => {
      const options = { weekday: 'long', day: 'numeric', month: 'short' }
      return new Date().toLocaleDateString('uz-UZ', options)
    })

    // Console distinct accent colors matching the premium widget style
    const getConsoleAccent = (ps) => {
      const fixedAccents = {
        ps5_01: { color: '#FFD700', rgb: '255, 215, 0' }, // Gold
        ps4_01: { color: '#FF3B30', rgb: '255, 59, 48' },  // Neon Red
        ps4_02: { color: '#007AFF', rgb: '0, 122, 255' },  // Neon Blue
        ps3_01: { color: '#30D158', rgb: '48, 209, 88' },  // Neon Yashil (Green)
        ps3_02: { color: '#FF9500', rgb: '255, 149, 0' }   // Neon Orange
      }
      if (fixedAccents[ps.id]) return fixedAccents[ps.id]
      
      // Fallback for dynamically added consoles
      if (ps.type === 'PS5') return { color: '#FFD700', rgb: '255, 215, 0' }
      if (ps.type === 'PS4') return { color: '#007AFF', rgb: '0, 122, 255' } // Default blue for new PS4
      if (ps.type === 'PS3') return { color: '#30D158', rgb: '48, 209, 88' } // Default green for new PS3
      
      return { color: '#FFD700', rgb: '255, 215, 0' }
    }

    const getConsoleImage = (type) => {
      const lower = type?.toLowerCase() || ''
      if (lower === 'ps5') return '/images/ps5.jpg'
      if (lower === 'ps4') return '/images/ps4.png'
      if (lower === 'ps3') return '/images/ps3.jpg'
      return `/images/${lower}.png`
    }

    const formatCurrency = (value) => {
      return new Intl.NumberFormat('uz-UZ').format(value)
    }

    const formatTime = (totalSeconds) => {
      const h = Math.floor(totalSeconds / 3600).toString().padStart(2, '0')
      const m = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0')
      const s = (totalSeconds % 60).toString().padStart(2, '0')
      return `${h}:${m}:${s}`
    }

    const formatTimeOnly = (isoString) => {
      if (!isoString) return '--:--'
      const date = new Date(isoString)
      return date.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    }

    // Split timer text to display seconds as superscript
    const getSplitTime = (ps) => {
      let totalSeconds = ps.elapsedSeconds
      if (ps.timeLimitMinutes) {
        const limitSeconds = ps.timeLimitMinutes * 60
        totalSeconds = Math.max(0, limitSeconds - ps.elapsedSeconds)
      }
      const h = Math.floor(totalSeconds / 3600).toString().padStart(2, '0')
      const m = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0')
      const s = (totalSeconds % 60).toString().padStart(2, '0')
      return { main: `${h}:${m}`, sec: s }
    }

    const getProgressPercent = (ps) => {
      if (!ps.timeLimitMinutes) return 100 // pulsing highlight for open ended
      const limitSeconds = ps.timeLimitMinutes * 60
      return Math.min(100, (ps.elapsedSeconds / limitSeconds) * 100)
    }

    const isEndingSoon = (ps) => {
      if (!ps.timeLimitMinutes) return false
      const limitSeconds = ps.timeLimitMinutes * 60
      const remainingSeconds = limitSeconds - ps.elapsedSeconds
      return remainingSeconds > 0 && remainingSeconds <= (state.settings.warnMinutes * 60)
    }

    const getSnackEmoji = (name) => {
      const lower = name.toLowerCase()
      if (lower.includes('coke') || lower.includes('coca') || lower.includes('red bull') || lower.includes('fanta') || lower.includes('sprite')) return '🥤'
      if (lower.includes('tea') || lower.includes('choy')) return '🍵'
      if (lower.includes('coffee') || lower.includes('kofe')) return '☕'
      if (lower.includes('hot dog') || lower.includes('hotdog')) return '🌭'
      return '📦'
    }

    const setQuickMode = (psId, limit) => {
      selectedModes[psId] = limit
    }

    const startQuickSession = (psId) => {
      const limit = selectedModes[psId] === undefined ? null : selectedModes[psId]
      startSession(psId, limit)
    }

    const goToShopForConsole = (psId) => {
      state.cart.assignedPsId = psId
      emit('navigate', 'shop')
    }

    // Modal stop actions
    const handleStopClick = (ps) => {
      const hourlyRate = getRateForType(ps.type)
      const playCost = Math.round((ps.elapsedSeconds / 3600) * hourlyRate)
      const snacksCost = ps.snacks.reduce((sum, item) => sum + (item.price * item.qty), 0)

      stopModal.ps = ps
      stopModal.playCost = playCost
      stopModal.snacksCost = snacksCost
      stopModal.totalCost = playCost + snacksCost
      stopModal.accent = getConsoleAccent(ps)
      stopModal.show = true
    }

    const confirmStopSession = () => {
      if (stopModal.ps) {
        stopSession(stopModal.ps.id)
        closeStopModal()
      }
    }

    const closeStopModal = () => {
      stopModal.show = false
      stopModal.ps = null
    }

    const quickStart = (psId) => {
      startSession(psId, null) // open time
      quickActionOpen.value = false
    }

    const quickStop = (ps) => {
      quickActionOpen.value = false
      handleStopClick(ps)
    }

    return {
      state,
      activeCount,
      emptyCount,
      currentDate,
      selectedModes,
      stopModal,
      quickActionOpen,
      quickStart,
      quickStop,
      getConsoleAccent,
      getConsoleImage,
      getRateForType,
      getSessionCost,
      formatCurrency,
      formatTime,
      formatTimeOnly,
      getSplitTime,
      getProgressPercent,
      isEndingSoon,
      getSnackEmoji,
      setQuickMode,
      startQuickSession,
      goToShopForConsole,
      handleStopClick,
      confirmStopSession,
      closeStopModal
    }
  }
}
</script>

<style scoped>
.screen-home {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: transparent; /* Transparent to show cream canvas */
  min-height: 100%;
}

/* Header style */
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.header-icon {
  font-size: 26px;
}

.header-title {
  font-family: var(--font-header);
  font-size: 20px;
  font-weight: 800;
  color: #111827;
}

.header-subtitle {
  font-size: 11px;
  font-weight: 600;
  color: #4B5563;
}

.header-actions {
  display: flex;
  gap: 8px;
}

.header-btn {
  background: #1C1E24;
  border: 1px solid rgba(255, 255, 255, 0.05);
  font-size: 14px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: background 0.2s;
  color: #FFFFFF;
}

.header-btn:hover {
  background: #252830;
}

.noti-badge {
  position: absolute;
  top: 1px;
  right: 1px;
  width: 7px;
  height: 7px;
  background: var(--accent-rose);
  border-radius: 50%;
  border: 1.5px solid #0c0d10;
}

/* Status summary badge */
.status-summary {
  display: flex;
  justify-content: flex-start;
}

.summary-badge {
  background: #1C1E24;
  border: 1px solid rgba(255,255,255,0.05);
  border-radius: 20px;
  padding: 6px 14px;
  font-size: 11px;
  font-weight: 600;
  color: #8E929E;
  display: flex;
  align-items: center;
  gap: 6px;
  box-shadow: var(--shadow-sm);
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.active-dot {
  background: var(--accent-emerald);
}

.empty-dot {
  background: var(--accent-blue);
}

.divider {
  color: #3f424c;
  margin: 0 2px;
}

/* Consoles Grid (Dark Neon Widgets) */
.console-grid {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 4px;
}

/* Premium Console Card */
.premium-console-card {
  background: #0B0B0B; /* Pitch black */
  border-radius: 24px;
  display: flex;
  position: relative;
  overflow: hidden;
  min-height: 220px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.03);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.premium-console-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.7), inset 0 1px 2px rgba(255, 255, 255, 0.08);
}

/* Right 50%: Art Zone */
.card-art-zone {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 50%;
  pointer-events: none;
  z-index: 1;
}

.cyber-glow {
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, rgba(11,11,11,1) 0%, rgba(var(--accent-rgb), 0.1) 50%, rgba(var(--accent-rgb), 0.2) 100%);
  mix-blend-mode: overlay;
  z-index: 3;
}

.circuit-bg {
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: 
    radial-gradient(circle at 50% 50%, rgba(var(--accent-rgb), 0.2) 1px, transparent 1px),
    linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px);
  background-size: 20px 20px;
  z-index: 1;
}

.console-img {
  position: absolute;
  top: 0;
  right: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  z-index: 2;
  opacity: 0.9;
  -webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.1) 20%, black 60%, black 100%);
  mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.1) 20%, black 60%, black 100%);
}

/* Options Dots */
.options-dots {
  position: absolute;
  top: 20px;
  right: 20px;
  color: #71717A;
  font-size: 22px;
  line-height: 0.5;
  cursor: pointer;
  z-index: 10;
  letter-spacing: 2px;
}

/* Left 60%: Content Zone */
.card-content-zone {
  width: 60%;
  padding: 24px;
  display: flex;
  flex-direction: column;
  z-index: 2;
  position: relative;
}

/* Header */
.card-header-top {
  display: flex;
  flex-direction: column;
  margin-bottom: 12px;
}

.console-title {
  font-family: var(--font-header);
  font-weight: 900;
  font-size: 22px;
  letter-spacing: -0.5px;
  color: var(--accent-color);
  text-shadow: 0 0 16px rgba(var(--accent-rgb), 0.3);
  margin: 0;
}

.console-subtitle {
  font-size: 13px;
  font-weight: 700;
  color: #A1A1AA;
  letter-spacing: 0.5px;
  margin-top: -2px;
}

/* Status Badge */
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: 20px;
  padding: 6px 14px;
  align-self: flex-start;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.5px;
  margin-bottom: 20px;
}

.empty-badge {
  border: 1px solid rgba(var(--accent-rgb), 0.3);
  background: rgba(var(--accent-rgb), 0.05);
  color: var(--accent-color);
}

.active-badge {
  border: 1px solid rgba(var(--accent-rgb), 0.3);
  background: rgba(var(--accent-rgb), 0.08);
  color: var(--accent-color);
}

.glow-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--accent-color);
  box-shadow: 0 0 8px var(--accent-color);
}

.active-dot-color {
  background-color: var(--accent-color);
  box-shadow: 0 0 8px var(--accent-color);
}

.limit-lbl {
  opacity: 0.6;
  margin-left: 2px;
}

/* Tariff Row */
.tariff-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #17171A; /* Sleek dark gray */
  padding: 12px 16px;
  border-radius: 12px;
  margin-bottom: 16px;
  font-size: 12px;
}

.tariff-lbl {
  color: #71717A;
  font-weight: 600;
}

.tariff-val {
  color: #FFFFFF;
  font-weight: 900;
  font-size: 13px;
  font-family: var(--font-header);
}

.text-accent {
  color: var(--accent-color);
  text-shadow: 0 0 8px rgba(var(--accent-rgb), 0.4);
}

/* Time Selector */
.time-selector {
  display: flex;
  background: #0B0B0B;
  padding: 4px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.03);
  margin-bottom: 24px;
  gap: 4px;
}

.time-btn {
  flex: 1;
  background: transparent;
  border: none;
  color: #71717A;
  font-size: 10px;
  font-weight: 700;
  padding: 10px 0;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.time-btn.active {
  background: #18181B;
  color: #FFFFFF;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

/* Start Button */
.btn-primary-start {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--accent-color);
  color: #000000;
  font-family: var(--font-header);
  font-weight: 900;
  font-size: 14px;
  padding: 14px;
  border: none;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 4px 20px rgba(var(--accent-rgb), 0.3);
  margin-top: auto;
}

.btn-primary-start:active {
  transform: scale(0.98);
}

.start-icon {
  font-size: 10px;
}

/* Active State Styles */
.active-timer {
  display: flex;
  flex-direction: column;
  margin-bottom: 12px;
}

.timer-digits {
  font-family: var(--font-header);
  font-weight: 900;
  display: flex;
  align-items: flex-start;
  color: var(--accent-color);
  text-shadow: 0 0 16px rgba(var(--accent-rgb), 0.4);
}

.digits-main {
  font-size: 32px;
  line-height: 1;
  letter-spacing: -1px;
}

.digits-sec {
  font-size: 14px;
  margin-left: 2px;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 700;
}

.timer-lbl {
  font-size: 8px;
  text-transform: uppercase;
  color: #71717A;
  font-weight: 700;
  margin-top: 4px;
  letter-spacing: 0.5px;
}

/* Progress bar */
.progress-bar-container {
  height: 4px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 2px;
  margin-bottom: 12px;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  background: var(--accent-color);
  box-shadow: 0 0 8px var(--accent-color);
  border-radius: 2px;
  transition: width 0.5s linear;
}

.pulse-bar {
  animation: pulseGlow 1.5s infinite ease-in-out;
}

/* Snacks */
.attached-snacks {
  font-size: 9px;
  margin-bottom: 12px;
}

.snacks-list {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.snack-tag {
  background: rgba(255, 255, 255, 0.05);
  padding: 4px 6px;
  border-radius: 8px;
  color: #D4D4D8;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.mt-1 { margin-top: 4px; }
.mt-auto { margin-top: auto; }

/* Active Actions */
.active-actions {
  display: flex;
  gap: 8px;
}

.btn-action-stop, .btn-action-shop {
  flex: 1;
  font-family: var(--font-header);
  font-weight: 800;
  font-size: 11px;
  padding: 10px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-action-stop {
  background: rgba(239, 68, 68, 0.1);
  color: #EF4444;
  border: 1px solid rgba(239, 68, 68, 0.2);
}

.btn-action-shop {
  background: rgba(255, 255, 255, 0.05);
  color: #FFFFFF;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Tooltip */
.alert-tooltip {
  position: absolute;
  top: 20px;
  right: 20px;
  font-size: 8px;
  font-weight: 800;
  background: #EF4444;
  color: white;
  padding: 4px 8px;
  border-radius: 8px;
  z-index: 10;
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);
}

/* CUSTOM RECEIPT MODAL BACKDROP */
.modal-backdrop {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(8px);
  z-index: 1010;
  display: flex;
  align-items: flex-end;
}

/* Receipt Modal Card style (gorgeous glassmorphism dark mode) */
.receipt-modal-card {
  width: 100%;
  background: #15161B;
  border-top-left-radius: 32px;
  border-top-right-radius: 32px;
  padding: 24px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 -15px 40px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  position: relative;
}

.close-receipt-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  background: #20222A;
  border: none;
  font-size: 20px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  color: #FFFFFF;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.receipt-header {
  text-align: center;
  margin-bottom: 16px;
}

.receipt-badge {
  display: inline-block;
  font-size: 8px;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 12px;
  border: 1px solid;
  letter-spacing: 0.5px;
  margin-bottom: 10px;
}

.receipt-title {
  font-family: var(--font-header);
  font-size: 20px;
  font-weight: 800;
  color: #FFFFFF;
  margin-bottom: 4px;
}

.receipt-subtitle {
  font-size: 11px;
  color: #8E929E;
}

.receipt-divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08) 20%, rgba(255,255,255,0.08) 80%, transparent);
  margin: 8px 0 16px;
}

.receipt-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  background: #0E0F12;
  padding: 12px;
  border-radius: 16px;
  margin-bottom: 16px;
  border: 1px solid rgba(255, 255, 255, 0.03);
}

.meta-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.meta-label {
  font-size: 9px;
  color: #8E929E;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.meta-value {
  font-size: 12px;
  font-weight: 700;
  color: #FFFFFF;
}

.highlight-val {
  color: #00FF66;
}

/* Billing rows */
.billing-details {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 16px;
}

.billing-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
}

.row-label {
  color: #8E929E;
  display: flex;
  align-items: center;
  gap: 8px;
}

.row-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.row-value {
  font-weight: 700;
  font-family: var(--font-header);
  color: #FFFFFF;
}

/* Snacks Itemization Inside Receipt */
.snacks-itemization-box {
  background: rgba(255, 255, 255, 0.02);
  border-radius: 12px;
  padding: 10px 12px;
  margin-top: 4px;
  border-left: 2px solid #F97316;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.snack-item-row {
  display: flex;
  justify-content: space-between;
  font-size: 10px;
}

.snack-item-name {
  color: #8E929E;
}

.snack-item-cost {
  font-weight: 600;
  color: #FFFFFF;
}

/* Total Section */
.receipt-total-section {
  background: #0E0F12;
  border-radius: 16px;
  padding: 14px;
  margin-bottom: 16px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.total-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.total-lbl {
  font-family: var(--font-header);
  font-weight: 700;
  font-size: 13px;
  color: #8E929E;
}

.total-val {
  font-family: var(--font-header);
  font-weight: 900;
  font-size: 18px;
}

.receipt-question {
  font-size: 10px;
  color: #FF7B7B;
  text-align: center;
  font-weight: 500;
  margin-bottom: 8px;
}

/* Receipt Actions */
.receipt-actions {
  display: flex;
  gap: 10px;
}

.btn-receipt {
  flex: 1;
  font-family: var(--font-header);
  font-weight: 700;
  font-size: 12px;
  padding: 12px 16px;
  border: none;
  border-radius: 14px;
  cursor: pointer;
  transition: all 0.2s;
  text-align: center;
}

.btn-receipt-cancel {
  background: #20222A;
  color: #8E929E;
  border: 1px solid rgba(255,255,255,0.03);
}
.btn-receipt-cancel:hover {
  background: #282B35;
}

.btn-receipt-confirm {
  color: #000000;
}
.btn-receipt-confirm:hover {
  transform: translateY(-1px);
}

/* QUICK ACTION TRIGGER & SHEET STYLES */
.status-summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.btn-quick-actions-trigger {
  font-family: var(--font-header);
  font-weight: 700;
  font-size: 10px;
  color: #0072FF;
  background: rgba(0, 114, 255, 0.08);
  border: 1px solid rgba(0, 114, 255, 0.15);
  padding: 5px 12px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-quick-actions-trigger:hover {
  background: rgba(0, 114, 255, 0.15);
  transform: translateY(-1px);
}

.quick-action-backdrop {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(5px);
  z-index: 1005;
  display: flex;
  align-items: flex-end;
}

.quick-action-sheet {
  width: 100%;
  background: #141519;
  border-top-left-radius: 28px;
  border-top-right-radius: 28px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 24px;
  color: #FFFFFF;
  box-shadow: 0 -10px 30px rgba(0,0,0,0.4);
}

.sheet-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.sheet-title {
  font-family: var(--font-header);
  font-size: 16px;
  font-weight: 800;
}

.sheet-close {
  background: #20222A;
  border: none;
  font-size: 20px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  color: #FFFFFF;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sheet-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sheet-section-title {
  font-size: 10px;
  color: #8E929E;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 4px;
}

.quick-console-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.quick-ps-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.03);
  padding: 10px 14px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.03);
}

.quick-ps-name {
  font-size: 12px;
  font-weight: 700;
  font-family: var(--font-header);
}

.quick-ps-status {
  font-size: 8px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 8px;
}

.quick-ps-status.active {
  background: rgba(16, 185, 129, 0.12);
  color: #10B981;
}

.quick-ps-status.ready {
  background: rgba(59, 130, 246, 0.12);
  color: #3B82F6;
}

.quick-action-btn {
  font-family: var(--font-header);
  font-weight: 800;
  font-size: 11px;
  padding: 6px 14px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.quick-action-btn.start {
  background: #00FF66;
  color: #FFFFFF;
  box-shadow: 0 4px 10px rgba(0, 255, 102, 0.2);
}

.quick-action-btn.start:hover {
  transform: scale(1.05);
}

.quick-action-btn.stop {
  background: rgba(239, 68, 68, 0.15);
  color: #EF4444;
}
</style>
