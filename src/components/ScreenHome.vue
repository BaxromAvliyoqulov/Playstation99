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
    <main class="console-grid">
      <div 
        v-for="ps in state.playstations" 
        :key="ps.id"
        class="console-card"
        :class="ps.status === 'active' ? 'card-active' : 'card-empty'"
        :style="{ 
          '--accent-color': getConsoleAccent(ps.id).color,
          '--accent-rgb': getConsoleAccent(ps.id).rgb
        }"
      >
        <!-- Card Header -->
        <div class="card-header">
          <div class="header-main-info">
            <span class="console-name">{{ ps.name }}</span>
            <span class="console-type">{{ ps.type }}</span>
          </div>
          <span class="options-dots">•••</span>
        </div>

        <!-- ACTIVE STATE -->
        <div v-if="ps.status === 'active'" class="active-content">
          <!-- Timer Display (Large, with superscript seconds like image) -->
          <div class="timer-section">
            <div class="timer-digits">
              <span class="digits-main">{{ getSplitTime(ps).main }}</span>
              <span class="digits-sec">{{ getSplitTime(ps).sec }}</span>
            </div>
            <div class="timer-lbl">
              {{ ps.timeLimitMinutes ? 'Qolgan vaqt' : 'Faoliyat vaqti' }}
            </div>
          </div>

          <!-- Accent colored active pill status -->
          <div class="active-status-pill">
            <span class="pill-dot"></span>
            <span class="pill-text">🕹️ FAOL</span>
            <span class="pill-info-label" v-if="ps.timeLimitMinutes">Limitli</span>
            <span class="pill-info-label" v-else>Cheksiz</span>
          </div>

          <!-- Visual Progress Bar (A glowing neon progress bar matching the image style) -->
          <div class="progress-bar-container">
            <div 
              class="progress-bar-fill"
              :style="{ width: getProgressPercent(ps) + '%' }"
              :class="{ 'pulse-bar': !ps.timeLimitMinutes }"
            ></div>
          </div>

          <!-- Cost Accumulator -->
          <div class="cost-section">
            <span class="cost-label">Joriy hisob:</span>
            <span class="cost-value">{{ formatCurrency(getSessionCost(ps)) }} UZS</span>
          </div>

          <!-- Attached snacks -->
          <div class="attached-snacks">
            <div v-if="ps.snacks.length > 0" class="snacks-list">
              <span 
                v-for="snack in ps.snacks" 
                :key="snack.id" 
                class="snack-tag"
              >
                {{ getSnackEmoji(snack.name) }} {{ snack.qty }}x
              </span>
            </div>
            <div v-else class="snacks-empty">Mahsulot biriktirilmagan</div>
          </div>

          <!-- Alert Tooltip ending soon -->
          <div v-if="isEndingSoon(ps)" class="alert-tooltip animate-pulse-glow">
            ⚠️ Vaqt tugayapti!
          </div>

          <!-- Actions -->
          <div class="card-actions">
            <button @click="handleStopClick(ps)" class="btn-card btn-stop">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="btn-svg-icon"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect></svg>
              <span>Stop</span>
            </button>
            <button @click="goToShopForConsole(ps.id)" class="btn-card btn-add-shop">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="btn-svg-icon"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              <span>Do'kon</span>
            </button>
          </div>
        </div>

        <!-- EMPTY STATE -->
        <div v-else class="empty-content">
          <!-- Empty Card Status Pill -->
          <div class="empty-status-pill">
            <span class="pill-dot empty-dot-glow"></span>
            <span>TAYYOR / BO'SH</span>
          </div>

          <div class="rate-info-box">
            <span class="rate-lbl">Tarif</span>
            <span class="rate-val">{{ formatCurrency(getRateForType(ps.type)) }} UZS/soat</span>
          </div>

          <!-- Quick Actions Selector (Dark theme segmented controller) -->
          <div class="quick-timer-selector">
            <button 
              @click="setQuickMode(ps.id, null)" 
              class="time-btn" 
              :class="{ active: selectedModes[ps.id] === null }"
            >
              Open Time
            </button>
            <button 
              @click="setQuickMode(ps.id, 60)" 
              class="time-btn" 
              :class="{ active: selectedModes[ps.id] === 60 }"
            >
              1 soat
            </button>
            <button 
              @click="setQuickMode(ps.id, 120)" 
              class="time-btn" 
              :class="{ active: selectedModes[ps.id] === 120 }"
            >
              2 soat
            </button>
          </div>

          <!-- Action -->
          <button @click="startQuickSession(ps.id)" class="btn-start-action">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" class="btn-svg-icon"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            <span>Start seans</span>
          </button>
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
    const getConsoleAccent = (id) => {
      const accents = {
        ps5_01: { color: '#FFD700', rgb: '255, 215, 0' }, // Gold
        ps4_01: { color: '#FF3B30', rgb: '255, 59, 48' },  // Neon Red
        ps4_02: { color: '#007AFF', rgb: '0, 122, 255' },  // Neon Blue
        ps3_01: { color: '#30D158', rgb: '48, 209, 88' },  // Neon Yashil (Green)
        ps3_02: { color: '#FF9500', rgb: '255, 149, 0' }   // Neon Orange
      }
      return accents[id] || { color: '#FFD700', rgb: '255, 215, 0' }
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
      stopModal.accent = getConsoleAccent(ps.id)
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

/* Base Card Style (Minimalist dark widget from reference image) */
.console-card {
  background: #111217; /* Solid matte black/charcoal */
  border-radius: 28px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45), 0 0 16px rgba(var(--accent-rgb), 0.06);
  border: 1.5px solid rgba(var(--accent-rgb), 0.15);
  color: #FFFFFF;
  min-height: 254px;
}

.console-card:hover {
  transform: translateY(-2px);
  border-color: rgba(var(--accent-rgb), 0.45);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.55), 0 0 24px rgba(var(--accent-rgb), 0.18);
}

/* Card Header */
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.header-main-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.console-name {
  font-family: var(--font-header);
  font-weight: 800;
  font-size: 16px;
  letter-spacing: -0.2px;
  color: var(--accent-color);
  text-shadow: 0 0 10px rgba(var(--accent-rgb), 0.15);
}

.console-type {
  font-size: 10px;
  font-weight: 800;
  color: #9CA3AF;
  letter-spacing: 0.5px;
}

.options-dots {
  color: #4C505C;
  font-size: 12px;
  cursor: pointer;
}

/* Active State Card Timer */
.timer-section {
  text-align: left;
  margin: 8px 0 12px;
}

.timer-digits {
  font-family: var(--font-header);
  font-weight: 900;
  display: flex;
  align-items: flex-start;
  color: var(--accent-color);
  text-shadow: 0 0 12px rgba(var(--accent-rgb), 0.35);
}

.digits-main {
  font-size: 36px;
  line-height: 1.1;
  letter-spacing: -0.5px;
}

.digits-sec {
  font-size: 16px;
  margin-top: 1px;
  margin-left: 2px;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 700;
}

.timer-lbl {
  font-size: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #8E929E;
  margin-top: 4px;
  font-weight: 600;
}

/* Accent status pill */
.active-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(var(--accent-rgb), 0.12);
  border-radius: 12px;
  padding: 4px 10px;
  margin-bottom: 12px;
  align-self: flex-start;
}

.pill-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: var(--accent-color);
  box-shadow: 0 0 6px var(--accent-color);
}

.pill-text {
  font-size: 9px;
  font-weight: 700;
  color: var(--accent-color);
}

.pill-info-label {
  font-size: 8px;
  font-weight: 500;
  color: #FFFFFF;
  opacity: 0.6;
  border-left: 1px solid rgba(255, 255, 255, 0.15);
  padding-left: 6px;
  margin-left: 2px;
}

/* Glowing Neon Progress Bar */
.progress-bar-container {
  height: 6px;
  background: #20222A;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 12px;
}

.progress-bar-fill {
  height: 100%;
  background-color: var(--accent-color);
  box-shadow: 0 0 8px var(--accent-color);
  border-radius: 4px;
  transition: width 0.5s ease-out;
}

.pulse-bar {
  animation: pulseGlow 1.5s infinite ease-in-out;
}

/* Cost Accumulator */
.cost-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  margin-bottom: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  padding-bottom: 8px;
}

.cost-label {
  color: #8E929E;
}

.cost-value {
  font-weight: 700;
  font-family: var(--font-header);
  color: var(--accent-color);
}

/* Attached snacks */
.attached-snacks {
  font-size: 9px;
  margin-bottom: 14px;
}

.snacks-list {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.snack-tag {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.03);
  padding: 3px 6px;
  border-radius: 8px;
  font-weight: 600;
  color: #FFFFFF;
}

.snacks-empty {
  color: #4C505C;
  font-style: italic;
}

/* Alert Tooltip ending soon */
.alert-tooltip {
  position: absolute;
  top: 40px;
  right: 12px;
  font-size: 8px;
  font-weight: 700;
  background: var(--accent-rose);
  color: white;
  padding: 3px 8px;
  border-radius: 6px;
  box-shadow: 0 4px 10px rgba(239, 68, 68, 0.3);
}

/* Actions inside Card */
.card-actions {
  display: flex;
  gap: 6px;
  margin-top: auto;
}

.btn-card {
  flex: 1;
  font-family: var(--font-header);
  font-weight: 700;
  font-size: 11px;
  padding: 8px 12px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.btn-stop {
  background: rgba(255, 59, 48, 0.1);
  color: #FF3B30;
  border: 1px solid rgba(255, 59, 48, 0.15);
}
.btn-stop:hover {
  background: #FF3B30;
  color: #FFFFFF;
  box-shadow: 0 4px 12px rgba(255, 59, 48, 0.25);
}

.btn-add-shop {
  background: rgba(255, 255, 255, 0.05);
  color: #FFFFFF;
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.btn-add-shop:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.25);
}

/* EMPTY STATE CARD UI */
.empty-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(var(--accent-rgb), 0.08);
  border-radius: 12px;
  padding: 4px 10px;
  margin-top: 6px;
  margin-bottom: 16px;
  align-self: flex-start;
  font-size: 9px;
  font-weight: 800;
  color: var(--accent-color);
  border: 1px solid rgba(var(--accent-rgb), 0.18);
}

.empty-dot-glow {
  background-color: var(--accent-color);
  box-shadow: 0 0 8px var(--accent-color);
}

.rate-info-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  margin-bottom: 16px;
  background: rgba(255, 255, 255, 0.02);
  padding: 8px 10px;
  border-radius: 10px;
}

.rate-lbl {
  color: #8E929E;
}

.rate-val {
  font-weight: 700;
  font-family: var(--font-header);
}

.quick-timer-selector {
  display: flex;
  gap: 4px;
  background: #0E0F12;
  padding: 3px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.04);
  margin-bottom: 16px;
}

.time-btn {
  flex: 1;
  font-size: 9px;
  font-weight: 600;
  padding: 7px 8px;
  border: none;
  background: transparent;
  color: #8E929E;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.time-btn.active {
  background: var(--accent-color);
  color: #FFFFFF;
  font-weight: 850;
  box-shadow: 0 4px 12px rgba(var(--accent-rgb), 0.25);
}

.btn-start-action {
  font-family: var(--font-header);
  font-weight: 900;
  font-size: 12px;
  padding: 10px 16px;
  border: none;
  border-radius: 12px;
  background: var(--accent-color);
  color: #FFFFFF;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 4px 14px rgba(var(--accent-rgb), 0.25);
  margin-top: auto;
  letter-spacing: 0.2px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-start-action:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(var(--accent-rgb), 0.4);
}

.btn-start-action:active {
  transform: translateY(1px);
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
