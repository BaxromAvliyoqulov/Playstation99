<template>
  <div class="screen-analytics animate-fade-in">
    <!-- Header -->
    <header class="app-header">
      <h1 class="header-title">📊 Finansal Analitika</h1>
    </header>

    <!-- Net Worth Card -->
    <section class="networth-card">
      <div class="networth-top">
        <span class="networth-lbl">Umumiy Tushum (Bugun)</span>
        <span class="growth-indicator">▲ +12.5%</span>
      </div>
      <div class="networth-val">{{ formatCurrency(state.financials.totalRevenue) }} UZS</div>
      <div class="networth-footer">vs kechagi kunga nisbatan</div>
    </section>

    <!-- Segmented Tab Control -->
    <section class="segmented-control">
      <button 
        v-for="tab in ['Kunlik', 'Haftalik', 'Oylik']" 
        :key="tab"
        @click="activePeriod = tab"
        class="segment-tab"
        :class="{ active: activePeriod === tab }"
      >
        {{ tab }}
      </button>
    </section>

    <!-- Chart Section 1: Revenue Allocation Donut -->
    <section class="analytics-section">
      <h2 class="section-title">Daromad ulushi (Turlar bo'yicha)</h2>
      <div class="donut-chart-container">
        <!-- SVG Donut -->
        <svg viewBox="0 0 160 160" class="donut-svg">
          <!-- Background track -->
          <circle cx="80" cy="80" r="55" fill="transparent" stroke="#F3F4F6" stroke-width="18" />
          
          <!-- PS5 Segment -->
          <circle 
            cx="80" 
            cy="80" 
            r="55" 
            fill="transparent" 
            stroke="var(--accent-emerald)" 
            stroke-width="18" 
            :stroke-dasharray="circumference"
            :stroke-dashoffset="donutOffsets.ps5"
            transform="rotate(-90 80 80)"
            stroke-linecap="round"
          />
          
          <!-- PS4 Segment -->
          <circle 
            cx="80" 
            cy="80" 
            r="55" 
            fill="transparent" 
            stroke="var(--accent-blue)" 
            stroke-width="18" 
            :stroke-dasharray="circumference"
            :stroke-dashoffset="donutOffsets.ps4"
            :transform="`rotate(${donutRotations.ps4} 80 80)`"
            stroke-linecap="round"
          />

          <!-- PS3 Segment -->
          <circle 
            cx="80" 
            cy="80" 
            r="55" 
            fill="transparent" 
            stroke="#8B5CF6" 
            stroke-width="18" 
            :stroke-dasharray="circumference"
            :stroke-dashoffset="donutOffsets.ps3"
            :transform="`rotate(${donutRotations.ps3} 80 80)`"
            stroke-linecap="round"
          />
          
          <!-- Shop Segment -->
          <circle 
            cx="80" 
            cy="80" 
            r="55" 
            fill="transparent" 
            stroke="#F97316" 
            stroke-width="18" 
            :stroke-dasharray="circumference"
            :stroke-dashoffset="donutOffsets.shop"
            :transform="`rotate(${donutRotations.shop} 80 80)`"
            stroke-linecap="round"
          />

          <!-- Text in center -->
          <text x="80" y="76" text-anchor="middle" class="donut-center-lbl">JAMI</text>
          <text x="80" y="94" text-anchor="middle" class="donut-center-val">100%</text>
        </svg>

        <!-- Legend -->
        <div class="chart-legend">
          <div class="legend-item">
            <span class="legend-dot bg-emerald"></span>
            <div class="legend-info">
              <span class="legend-name">PS5 Konsol</span>
              <span class="legend-val">{{ formatCurrency(state.financials.streamAllocation.PS5) }} UZS ({{ donutPercentages.ps5 }}%)</span>
            </div>
          </div>
          <div class="legend-item">
            <span class="legend-dot bg-blue"></span>
            <div class="legend-info">
              <span class="legend-name">PS4 Konsol</span>
              <span class="legend-val">{{ formatCurrency(state.financials.streamAllocation.PS4) }} UZS ({{ donutPercentages.ps4 }}%)</span>
            </div>
          </div>
          <div class="legend-item">
            <span class="legend-dot bg-purple"></span>
            <div class="legend-info">
              <span class="legend-name">PS3 Konsol</span>
              <span class="legend-val">{{ formatCurrency(state.financials.streamAllocation.PS3 || 0) }} UZS ({{ donutPercentages.ps3 }}%)</span>
            </div>
          </div>
          <div class="legend-item">
            <span class="legend-dot bg-orange"></span>
            <div class="legend-info">
              <span class="legend-name">Do'kon (Sotuv)</span>
              <span class="legend-val">{{ formatCurrency(state.financials.streamAllocation.Shop) }} UZS ({{ donutPercentages.shop }}%)</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Chart Section 2: Clean Weekly Stats -->
    <section class="analytics-section">
      <h2 class="section-title">Haftalik Daromad Tendensiyasi</h2>
      
      <div class="weekly-stats-list">
        <div class="weekly-stats-header">
          <span>Hafta kuni</span>
          <div class="header-columns">
            <span>Konsol daromadi</span>
            <span>Do'kon sotuvi</span>
          </div>
        </div>
        <div v-for="(d, index) in state.financials.dailyHistory" :key="'day-' + index" class="weekly-row">
          <div class="weekly-day">{{ d.day }}</div>
          <div class="weekly-values">
            <div class="val-pill console-val">
              <span class="val-icon">🎮</span>
              <span>{{ formatCurrency(d.psRevenue) }}</span>
            </div>
            <div class="val-pill shop-val">
              <span class="val-icon">🛒</span>
              <span>{{ formatCurrency(d.shopRevenue) }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Expense Calculator Section -->
    <section class="analytics-section expenses-calculator">
      <h2 class="section-title">📉 Xarajatlar va Sof Foyda Kalkulyatori</h2>
      
      <!-- Expense Input Rows -->
      <div class="expense-inputs-grid">
        <div class="expense-input-card">
          <span class="expense-icon">🏦</span>
          <div class="expense-meta">
            <span class="expense-name">Kredit (Bank)</span>
            <div class="expense-input-wrapper">
              <input type="number" v-model.number="expenses.credit" class="expense-field" />
              <span class="field-currency">UZS</span>
            </div>
          </div>
        </div>

        <div class="expense-input-card">
          <span class="expense-icon">🔌</span>
          <div class="expense-meta">
            <span class="expense-name">Elektr energiyasi</span>
            <div class="expense-input-wrapper">
              <input type="number" v-model.number="expenses.electricity" class="expense-field" />
              <span class="field-currency">UZS</span>
            </div>
          </div>
        </div>

        <div class="expense-input-card">
          <span class="expense-icon">🛒</span>
          <div class="expense-meta">
            <span class="expense-name">Do'kon zaxirasi</span>
            <div class="expense-input-wrapper">
              <input type="number" v-model.number="expenses.shopInventory" class="expense-field" />
              <span class="field-currency">UZS</span>
            </div>
          </div>
        </div>

        <div class="expense-input-card">
          <span class="expense-icon">🏢</span>
          <div class="expense-meta">
            <span class="expense-name">Kommunal xizmatlar</span>
            <div class="expense-input-wrapper">
              <input type="number" v-model.number="expenses.communal" class="expense-field" />
              <span class="field-currency">UZS</span>
            </div>
          </div>
        </div>

        <div class="expense-input-card full-width">
          <span class="expense-icon">🛠️</span>
          <div class="expense-meta">
            <span class="expense-name">Boshqa xarajatlar</span>
            <div class="expense-input-wrapper">
              <input type="number" v-model.number="expenses.other" class="expense-field" />
              <span class="field-currency">UZS</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Financial Calculator Results -->
      <div class="calculator-results">
        <div class="result-row">
          <span class="result-lbl">Umumiy Tushum (Bugun):</span>
          <span class="result-val revenue-color">+{{ formatCurrency(state.financials.totalRevenue) }} UZS</span>
        </div>
        <div class="result-row">
          <span class="result-lbl">Umumiy Xarajatlar:</span>
          <span class="result-val expense-color">-{{ formatCurrency(totalExpenses) }} UZS</span>
        </div>
        <div class="divider-line"></div>
        <div class="result-row net-profit-row">
          <span class="result-lbl highlight">Sof Foyda:</span>
          <span class="result-val net-profit-color" :class="{ negative: netProfit < 0 }">
            {{ netProfit >= 0 ? '+' : '' }}{{ formatCurrency(netProfit) }} UZS
          </span>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { ref, computed, reactive } from 'vue'
import { useAppStore } from '../store/AppStore'

export default {
  name: 'ScreenAnalytics',
  setup() {
    const { state } = useAppStore()
    const activePeriod = ref('Haftalik')
    
    // Donut calculations
    const circumference = 2 * Math.PI * 55 // ~345.575

    const formatCurrency = (value) => {
      return new Intl.NumberFormat('uz-UZ').format(value)
    }

    const donutPercentages = computed(() => {
      const ps5Val = state.financials.streamAllocation.PS5 || 0
      const ps4Val = state.financials.streamAllocation.PS4 || 0
      const ps3Val = state.financials.streamAllocation.PS3 || 0
      const shopVal = state.financials.streamAllocation.Shop || 0
      const total = ps5Val + ps4Val + ps3Val + shopVal

      if (total === 0) return { ps5: 25, ps4: 25, ps3: 25, shop: 25 }

      return {
        ps5: Math.round((ps5Val / total) * 100),
        ps4: Math.round((ps4Val / total) * 100),
        ps3: Math.round((ps3Val / total) * 100),
        shop: Math.round((shopVal / total) * 100)
      }
    })

    const donutOffsets = computed(() => {
      const p = donutPercentages.value
      const ps5Offset = circumference - (p.ps5 / 100) * circumference
      const ps4Offset = circumference - (p.ps4 / 100) * circumference
      const ps3Offset = circumference - (p.ps3 / 100) * circumference
      const shopOffset = circumference - (p.shop / 100) * circumference

      return {
        ps5: ps5Offset,
        ps4: ps4Offset,
        ps3: ps3Offset,
        shop: shopOffset
      }
    })

    const donutRotations = computed(() => {
      const p = donutPercentages.value
      // Start angles
      const ps5Angle = (p.ps5 / 100) * 360
      const ps4Angle = (p.ps4 / 100) * 360
      const ps3Angle = (p.ps3 / 100) * 360

      return {
        ps4: -90 + ps5Angle,
        ps3: -90 + ps5Angle + ps4Angle,
        shop: -90 + ps5Angle + ps4Angle + ps3Angle
      }
    })

    // SVG Bar/Line Chart Scaling Helpers
    // Max value in dailyHistory is around 550,000. Scale base = 600,000 for height = 120px
    const maxVal = 600000
    const chartHeight = 120 // y goes from 20 to 140

    const barPositionX = (index) => {
      // 30 is start margin. 300 / 6 = 50px spacing.
      return 30 + index * 47 + 10 // offset slightly to align
    }

    const barPositionY = (val) => {
      const h = (val / maxVal) * chartHeight
      return 140 - h
    }

    const barHeight = (val) => {
      return (val / maxVal) * chartHeight
    }

    const linePointX = (index) => {
      return 30 + index * 47 + 17 // align with center of bars
    }

    const linePointY = (val) => {
      // Scale shop value. Shop max is around 200,000. So we scale relative to 600,000 too, or give it a custom scale for visibility
      // Let's scale relative to 300,000 so the line sits nicely on top!
      const shopMax = 250000
      const h = (val / shopMax) * 90 // max height 90px
      return 130 - h
    }

    const linePathData = computed(() => {
      const points = state.financials.dailyHistory.map((d, index) => {
        const x = linePointX(index)
        const y = linePointY(d.shopRevenue)
        return `${x},${y}`
      })
      return `M ${points.join(' L ')}`
    })

    // Expenses state
    const expenses = reactive({
      credit: 0,
      electricity: 0,
      shopInventory: 0,
      communal: 0,
      other: 0
    })

    const totalExpenses = computed(() => {
      return (expenses.credit || 0) + 
             (expenses.electricity || 0) + 
             (expenses.shopInventory || 0) + 
             (expenses.communal || 0) + 
             (expenses.other || 0)
    })

    const netProfit = computed(() => {
      return state.financials.totalRevenue - totalExpenses.value
    })

    return {
      state,
      activePeriod,
      circumference,
      donutPercentages,
      donutOffsets,
      donutRotations,
      formatCurrency,
      expenses,
      totalExpenses,
      netProfit
    }
  }
}
</script>

<style scoped>
.screen-analytics {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Header */
.app-header {
  margin-bottom: 4px;
}

.header-title {
  font-family: var(--font-header);
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
}

/* Net worth Card */
.networth-card {
  background: linear-gradient(135deg, var(--text-primary) 0%, var(--accent-emerald-dark) 100%);
  border-radius: 20px;
  padding: 16px;
  color: white;
  box-shadow: var(--shadow-md);
}

.networth-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.networth-lbl {
  font-size: 10px;
  font-weight: 500;
  opacity: 0.8;
  letter-spacing: 0.5px;
}

.growth-indicator {
  font-size: 10px;
  font-weight: 700;
  color: var(--accent-emerald);
  background: rgba(16, 185, 129, 0.15);
  padding: 2px 8px;
  border-radius: 20px;
}

.networth-val {
  font-family: var(--font-header);
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.5px;
  margin-bottom: 6px;
}

.networth-footer {
  font-size: 9px;
  opacity: 0.5;
}

/* Segmented Control */
.segmented-control {
  display: flex;
  background: var(--bg-secondary);
  border: 1px solid var(--border-light);
  padding: 3px;
  border-radius: 12px;
}

.segment-tab {
  flex: 1;
  border: none;
  background: transparent;
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 11px;
  color: var(--text-secondary);
  padding: 8px 12px;
  cursor: pointer;
  border-radius: 9px;
  transition: all 0.2s;
}

.segment-tab.active {
  background: white;
  color: var(--text-primary);
  box-shadow: var(--shadow-sm);
}

/* Sections */
.analytics-section {
  background: white;
  border-radius: 20px;
  padding: 14px;
  border: 1px solid rgba(0, 0, 0, 0.04);
  box-shadow: var(--shadow-sm);
}

.section-title {
  font-family: var(--font-header);
  font-size: 13px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 14px;
}

/* Donut Chart Container */
.donut-chart-container {
  display: flex;
  align-items: center;
  gap: 16px;
}

.donut-svg {
  width: 100px;
  height: 100px;
  flex-shrink: 0;
}

.donut-center-lbl {
  font-size: 7px;
  font-weight: 600;
  fill: var(--text-tertiary);
  letter-spacing: 1px;
}

.donut-center-val {
  font-family: var(--font-header);
  font-size: 14px;
  font-weight: 800;
  fill: var(--text-primary);
}

.chart-legend {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.legend-item {
  display: flex;
  align-items: flex-start;
  gap: 6px;
}

.legend-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  margin-top: 3px;
  flex-shrink: 0;
}

.bg-emerald { background-color: var(--accent-emerald); }
.bg-blue { background-color: var(--accent-blue); }
.bg-purple { background-color: #8B5CF6; }
.bg-orange { background-color: #F97316; }

.legend-info {
  display: flex;
  flex-direction: column;
}

.legend-name {
  font-size: 10px;
  font-weight: 600;
  color: var(--text-primary);
}

.legend-val {
  font-size: 9px;
  color: var(--text-secondary);
}

/* Weekly Stats Clean List */
.weekly-stats-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.weekly-stats-header {
  display: flex;
  justify-content: space-between;
  padding: 0 8px 6px;
  font-size: 9px;
  color: var(--text-tertiary);
  font-weight: 600;
  border-bottom: 1px solid var(--border-light);
  margin-bottom: 4px;
}

.header-columns {
  display: flex;
  gap: 20px;
}

.weekly-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 8px;
  border-radius: 8px;
  background: #F9FAFB;
}

.weekly-day {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-secondary);
  width: 40px;
}

.weekly-values {
  display: flex;
  gap: 8px;
}

.val-pill {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 10px;
  font-weight: 700;
  min-width: 85px;
}

.console-val {
  background: rgba(16, 185, 129, 0.1);
  color: #059669;
}

.shop-val {
  background: rgba(249, 115, 22, 0.1);
  color: #C2410C;
}

.val-icon {
  font-size: 10px;
}

/* Expenses Calculator Section */
.expenses-calculator {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.expense-inputs-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.expense-inputs-grid .full-width {
  grid-column: span 2;
}

.expense-input-card {
  background: #F9FAFB;
  border: 1px solid #E5E7EB;
  border-radius: 16px;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.2s;
}

.expense-input-card:focus-within {
  border-color: #0072FF;
  background: #FFFFFF;
  box-shadow: 0 4px 12px rgba(0, 114, 255, 0.06);
}

.expense-icon {
  font-size: 20px;
  background: #FFFFFF;
  padding: 6px;
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.03);
}

.expense-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.expense-name {
  font-size: 10px;
  font-weight: 700;
  color: #4B5563;
}

.expense-input-wrapper {
  display: flex;
  align-items: center;
  position: relative;
}

.expense-field {
  width: 100%;
  border: none;
  background: transparent;
  font-family: var(--font-header);
  font-weight: 700;
  font-size: 12px;
  color: #111827;
  padding: 0;
  margin: 0;
  outline: none;
}

/* Remove spin buttons from number input */
.expense-field::-webkit-outer-spin-button,
.expense-field::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.field-currency {
  font-size: 8px;
  font-weight: 800;
  color: #9CA3AF;
  margin-left: 2px;
}

/* Calculator Results */
.calculator-results {
  background: #111217;
  border-radius: 18px;
  padding: 14px 16px;
  color: #FFFFFF;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 6px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.result-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.result-lbl {
  font-size: 10px;
  font-weight: 600;
  color: #9CA3AF;
}

.result-lbl.highlight {
  font-size: 12px;
  font-weight: 800;
  color: #FFFFFF;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.result-val {
  font-family: var(--font-header);
  font-weight: 850;
  font-size: 12px;
}

.result-val.revenue-color {
  color: #10B981;
}

.result-val.expense-color {
  color: #FF453A;
}

.divider-line {
  height: 1px;
  background: rgba(255, 255, 255, 0.08);
  margin: 2px 0;
}

.net-profit-row {
  padding-top: 2px;
}

.result-val.net-profit-color {
  font-size: 15px;
  font-weight: 900;
  color: #00FF66;
  text-shadow: 0 0 10px rgba(0, 255, 102, 0.2);
}

.result-val.net-profit-color.negative {
  color: #FF3B30;
  text-shadow: 0 0 10px rgba(255, 59, 48, 0.2);
}
</style>
