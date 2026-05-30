<template>
  <div class="screen-settings animate-fade-in">
    <!-- Header -->
    <header class="app-header">
      <div class="header-left">
        <button @click="$emit('navigate', 'home')" class="back-btn" title="Orqaga">
          ←
        </button>
        <h1 class="header-title">⚙️ Sozlamalar va Narxlar</h1>
      </div>
    </header>

    <!-- SECTION 1: KONSOL TARIFLARI -->
    <section class="settings-section">
      <h2 class="section-title">🎮 Konsol Tariflari (Soatbay)</h2>
      
      <div class="settings-list">
        <!-- PS5 Row -->
        <div class="setting-row-item">
          <div class="item-meta">
            <span class="row-icon">⚡</span>
            <div>
              <span class="row-title">PS5 Tarifi</span>
              <span class="row-desc">Joriy: {{ formatCurrency(state.settings.rates.PS5) }} UZS/soat</span>
            </div>
          </div>
          <div class="row-input-group">
            <input 
              v-model.number="ratesForm.PS5" 
              type="number" 
              placeholder="Tarif" 
              class="setting-input"
            />
            <button @click="saveRate('PS5')" class="btn btn-primary btn-sm btn-save">Saqlash</button>
          </div>
        </div>

        <!-- PS4 Row -->
        <div class="setting-row-item">
          <div class="item-meta">
            <span class="row-icon">🔵</span>
            <div>
              <span class="row-title">PS4 Tarifi</span>
              <span class="row-desc">Joriy: {{ formatCurrency(state.settings.rates.PS4) }} UZS/soat</span>
            </div>
          </div>
          <div class="row-input-group">
            <input 
              v-model.number="ratesForm.PS4" 
              type="number" 
              placeholder="Tarif" 
              class="setting-input"
            />
            <button @click="saveRate('PS4')" class="btn btn-primary btn-sm btn-save">Saqlash</button>
          </div>
        </div>

        <!-- PS3 Row -->
        <div class="setting-row-item">
          <div class="item-meta">
            <span class="row-icon">⚪</span>
            <div>
              <span class="row-title">PS3 Tarifi</span>
              <span class="row-desc">Joriy: {{ formatCurrency(state.settings.rates.PS3) }} UZS/soat</span>
            </div>
          </div>
          <div class="row-input-group">
            <input 
              v-model.number="ratesForm.PS3" 
              type="number" 
              placeholder="Tarif" 
              class="setting-input"
            />
            <button @click="saveRate('PS3')" class="btn btn-primary btn-sm btn-save">Saqlash</button>
          </div>
        </div>
      </div>

      <!-- Global alert minutes setting -->
      <div class="global-setting-item">
        <label for="warn-minutes" class="global-lbl">Ogohlantirish (daqiqa oldin):</label>
        <div class="row-input-group">
          <input 
            id="warn-minutes"
            v-model.number="state.settings.warnMinutes" 
            type="number" 
            class="setting-input limit-input"
          />
          <span class="input-suffix">daqiqa</span>
        </div>
      </div>
    </section>

    <!-- SECTION 2: DO'KON TOVARLARI -->
    <section class="settings-section">
      <h2 class="section-title">🛒 Do'kon Tovar Narxlari</h2>
      
      <div class="inventory-table-container">
        <div v-for="product in state.products" :key="product.id" class="inventory-row">
          <div class="inv-meta">
            <span class="inv-emoji">{{ getProductEmoji(product.name) }}</span>
            <div class="inv-details">
              <span class="inv-name">{{ product.name }}</span>
              <span class="inv-stock">Omborda: {{ product.stock }} ta</span>
            </div>
          </div>

          <div class="inv-actions">
            <!-- Price Input -->
            <input 
              type="number" 
              v-model.number="productPriceForm[product.id]" 
              class="inv-price-input"
            />
            <button @click="saveProductPrice(product.id)" class="inv-btn inv-btn-save" title="Saqlash">💾</button>
            <button @click="deleteProduct(product.id)" class="inv-btn inv-btn-delete" title="O'chirish">🗑️</button>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 3: YANGI TOVAR QO'SHISH -->
    <section class="settings-section">
      <h2 class="section-title">➕ Yangi Tovar Qo'shish</h2>
      
      <form @submit.prevent="handleAddNewProduct" class="add-product-form">
        <div class="form-group">
          <label class="form-label">Sarlavha (Nomi)</label>
          <input 
            v-model="newProduct.name" 
            type="text" 
            placeholder="Masalan, Ice Tea" 
            class="form-input"
            required
          />
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label">Narxi (UZS)</label>
            <input 
              v-model.number="newProduct.price" 
              type="number" 
              placeholder="12000" 
              class="form-input"
              required
            />
          </div>
          <div class="form-group">
            <label class="form-label">Miqdori (Omborda)</label>
            <input 
              v-model.number="newProduct.stock" 
              type="number" 
              placeholder="15" 
              class="form-input"
              required
            />
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Kategoriya</label>
          <select v-model="newProduct.category" class="form-input form-select">
            <option value="drinks">🥤 Ichimliklar</option>
            <option value="tea_coffee">🍵 Choy & Kofe</option>
            <option value="hotdog">🌭 Hot Dog / Fast Food</option>
          </select>
        </div>

        <!-- Simulated Upload Button -->
        <div class="form-group">
          <label class="form-label">Rasm Yuklash</label>
          <button 
            type="button" 
            @click="simulateUpload" 
            class="btn btn-outline w-full upload-btn"
            :class="{ 'upload-success': uploadStatus === 'Yuklandi!' }"
          >
            {{ uploadStatus === 'Yuklandi!' ? '✅ Rasm muvaffaqiyatli yuklandi' : '📁 Rasm tanlash (JPEG, PNG)' }}
          </button>
        </div>

        <button type="submit" class="btn btn-success w-full mt-2">
          Qo'shish
        </button>
      </form>
    </section>

    <!-- SECTION 4: TELEGRAM BOT -->
    <section class="settings-section">
      <h2 class="section-title">🤖 Telegram Bot Holati</h2>
      
      <div class="tg-bot-card">
        <div class="tg-bot-row">
          <div class="tg-bot-meta">
            <span class="tg-bot-icon">✈️</span>
            <div>
              <span class="tg-bot-title">Playstation99 Bot</span>
              <span class="tg-bot-desc">Seans yakunlanganda Telegram'ga xabar boradi</span>
            </div>
          </div>
          <div class="tg-status-badge" :class="botStatus.class">{{ botStatus.label }}</div>
        </div>

        <div class="tg-chat-ids">
          <div class="tg-chat-row">
            <span class="tg-chat-lbl">👤 Admin 1</span>
            <span class="tg-chat-val">587788509</span>
          </div>
          <div class="tg-chat-row">
            <span class="tg-chat-lbl">👤 Admin 2</span>
            <span class="tg-chat-val">8195259348</span>
          </div>
        </div>

        <button 
          @click="testBotConnection" 
          class="btn-test-bot"
          :disabled="botTesting"
        >
          <span v-if="botTesting">⏳ Yuborilmoqda...</span>
          <span v-else-if="botTestResult === 'success'">✅ Muvaffaqiyatli yuborildi!</span>
          <span v-else-if="botTestResult === 'error'">❌ Xato yuz berdi</span>
          <span v-else>🔔 Test xabar yuborish</span>
        </button>
      </div>
    </section>
  </div>
</template>

<script>
import { reactive, ref, onMounted, watch } from 'vue'
import { useAppStore } from '../store/AppStore'
import { sendTestNotification } from '../services/telegram.js'

export default {
  name: 'ScreenSettings',
  setup() {
    const { state, updateConsoleRate, updateProductPrice, deleteProduct, addProduct } = useAppStore()

    // Initialize forms
    const ratesForm = reactive({
      PS5: state.settings.rates.PS5,
      PS4: state.settings.rates.PS4,
      PS3: state.settings.rates.PS3
    })

    const productPriceForm = reactive({})
    
    // Sync product prices form with state products
    const syncPricesForm = () => {
      state.products.forEach(p => {
        productPriceForm[p.id] = p.price
      })
    }

    onMounted(syncPricesForm)
    watch(() => state.products.length, syncPricesForm, { deep: true })

    const newProduct = reactive({
      name: '',
      price: null,
      stock: null,
      category: 'drinks'
    })

    const uploadStatus = ref('Tanlanmagan')

    const formatCurrency = (value) => {
      return new Intl.NumberFormat('uz-UZ').format(value)
    }

    const getProductEmoji = (name) => {
      const lower = name.toLowerCase()
      if (lower.includes('coke') || lower.includes('coca')) return '🥤'
      if (lower.includes('red bull')) return '⚡'
      if (lower.includes('tea') || lower.includes('choy')) return '🍵'
      if (lower.includes('coffee') || lower.includes('kofe')) return '☕'
      if (lower.includes('hot dog') || lower.includes('hotdog')) return '🌭'
      return '🥤'
    }

    const saveRate = (type) => {
      updateConsoleRate(type, ratesForm[type])
      alert(`Konsol tarifi muvaffaqiyatli yangilandi: ${ratesForm[type]} UZS`)
    }

    const saveProductPrice = (productId) => {
      updateProductPrice(productId, productPriceForm[productId])
      alert('Tovar narxi yangilandi!')
    }

    const simulateUpload = () => {
      uploadStatus.value = 'Yuklanmoqda...'
      setTimeout(() => {
        uploadStatus.value = 'Yuklandi!'
      }, 1000)
    }

    const handleAddNewProduct = () => {
      addProduct(newProduct.name, newProduct.price, newProduct.stock, newProduct.category)
      
      // Reset form
      newProduct.name = ''
      newProduct.price = null
      newProduct.stock = null
      newProduct.category = 'drinks'
      uploadStatus.value = 'Tanlanmagan'
      
      alert('Yangi tovar muvaffaqiyatli qo\'shildi!')
    }

    const botTesting = ref(false)
    const botTestResult = ref(null) // null | 'success' | 'error'
    const botStatus = ref({ label: '✅ Ulangan', class: 'status-connected' })

    const testBotConnection = async () => {
      botTesting.value = true
      botTestResult.value = null
      const result = await sendTestNotification()
      botTesting.value = false
      if (result.success) {
        botTestResult.value = 'success'
        botStatus.value = { label: '✅ Ulangan', class: 'status-connected' }
        setTimeout(() => { botTestResult.value = null }, 3000)
      } else {
        botTestResult.value = 'error'
        botStatus.value = { label: '❌ Xato', class: 'status-error' }
        setTimeout(() => { botTestResult.value = null }, 3000)
      }
    }

    return {
      state,
      ratesForm,
      productPriceForm,
      newProduct,
      uploadStatus,
      botTesting,
      botTestResult,
      botStatus,
      formatCurrency,
      getProductEmoji,
      saveRate,
      saveProductPrice,
      deleteProduct,
      simulateUpload,
      handleAddNewProduct,
      testBotConnection
    }
  }
}
</script>

<style scoped>
.screen-settings {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Header */
.app-header {
  display: flex;
  align-items: center;
  margin-bottom: 4px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.back-btn {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: var(--text-primary);
  display: flex;
  align-items: center;
}

.header-title {
  font-family: var(--font-header);
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
}

/* Settings Sections */
.settings-section {
  background: white;
  border-radius: 20px;
  padding: 14px;
  border: 1px solid rgba(0, 0, 0, 0.04);
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
}

.section-title {
  font-family: var(--font-header);
  font-size: 13px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 12px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--bg-tertiary);
}

.settings-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.setting-row-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding-bottom: 10px;
  border-bottom: 1px dashed var(--bg-tertiary);
}

.setting-row-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.item-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}

.row-icon {
  font-size: 16px;
}

.row-title {
  font-size: 12px;
  font-weight: 700;
  display: block;
}

.row-desc {
  font-size: 10px;
  color: var(--text-tertiary);
  display: block;
}

.row-input-group {
  display: flex;
  align-items: center;
  gap: 6px;
}

.setting-input {
  border: 1px solid var(--bg-tertiary);
  border-radius: 8px;
  padding: 6px 8px;
  font-size: 12px;
  font-family: var(--font-body);
  outline: none;
  width: 70px;
  color: var(--text-primary);
  text-align: right;
}

.setting-input::-webkit-inner-spin-button, 
.setting-input::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.btn-save {
  padding: 6px 10px;
  font-size: 10px;
  border-radius: 8px;
  box-shadow: none;
}

.global-setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--bg-tertiary);
}

.global-lbl {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
}

.limit-input {
  width: 50px;
}

.input-suffix {
  font-size: 11px;
  color: var(--text-secondary);
}

/* Inventory List */
.inventory-table-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 200px;
  overflow-y: auto;
}

.inventory-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--bg-tertiary);
}

.inv-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}

.inv-emoji {
  font-size: 20px;
  background: var(--bg-secondary);
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.inv-details {
  display: flex;
  flex-direction: column;
}

.inv-name {
  font-size: 11px;
  font-weight: 700;
}

.inv-stock {
  font-size: 9px;
  color: var(--text-tertiary);
}

.inv-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.inv-price-input {
  width: 60px;
  padding: 4px 6px;
  border-radius: 6px;
  border: 1px solid var(--bg-tertiary);
  font-size: 11px;
  text-align: right;
  outline: none;
}

.inv-btn {
  background: var(--bg-secondary);
  border: 1px solid rgba(0,0,0,0.02);
  width: 24px;
  height: 24px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.inv-btn:hover {
  background: var(--bg-tertiary);
}

.inv-btn-delete:hover {
  background: var(--accent-rose-light);
}

/* Forms */
.add-product-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.form-row-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.form-label {
  font-size: 10px;
  font-weight: 600;
  color: var(--text-secondary);
}

.form-input {
  border: 1px solid var(--bg-tertiary);
  border-radius: 8px;
  padding: 8px 10px;
  font-size: 12px;
  outline: none;
  font-family: var(--font-body);
  color: var(--text-primary);
  background: var(--bg-secondary);
}

.form-input:focus {
  border-color: var(--accent-blue);
  background: white;
}

.form-select {
  cursor: pointer;
}

.upload-btn {
  font-family: var(--font-body);
  font-weight: 600;
  padding: 8px;
  background: transparent;
  color: var(--text-secondary);
  border: 1px dashed var(--text-tertiary);
  font-size: 11px;
}

.upload-success {
  border: 1px solid var(--accent-emerald);
  background: var(--accent-emerald-light);
  color: var(--accent-emerald-dark);
}

.mt-2 {
  margin-top: 8px;
}

/* Telegram Bot Section */
.tg-bot-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tg-bot-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.tg-bot-meta {
  display: flex;
  align-items: center;
  gap: 10px;
}

.tg-bot-icon {
  font-size: 22px;
  background: #EFF6FF;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tg-bot-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-primary);
  display: block;
}

.tg-bot-desc {
  font-size: 9px;
  color: var(--text-tertiary);
  display: block;
  margin-top: 2px;
}

.tg-status-badge {
  font-size: 10px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 20px;
}

.status-connected {
  background: #DCFCE7;
  color: #16A34A;
}

.status-error {
  background: #FEE2E2;
  color: #DC2626;
}

.tg-chat-ids {
  background: #F9FAFB;
  border-radius: 12px;
  padding: 8px 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border: 1px solid #F3F4F6;
}

.tg-chat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.tg-chat-lbl {
  font-size: 10px;
  font-weight: 600;
  color: var(--text-secondary);
}

.tg-chat-val {
  font-family: var(--font-header);
  font-size: 10px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 0.5px;
}

.btn-test-bot {
  width: 100%;
  padding: 10px 16px;
  border: none;
  border-radius: 12px;
  background: #111217;
  color: #FFFFFF;
  font-family: var(--font-header);
  font-weight: 700;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.btn-test-bot:hover:not(:disabled) {
  background: #1D1F2A;
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}

.btn-test-bot:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
