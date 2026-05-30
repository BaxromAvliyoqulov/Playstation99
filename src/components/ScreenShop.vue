<template>
  <div class="screen-shop animate-fade-in">
    <!-- Header -->
    <header class="app-header">
      <div class="header-left">
        <button @click="$emit('navigate', 'home')" class="back-btn" title="Orqaga">
          ←
        </button>
        <h1 class="header-title">🛒 Do'kon</h1>
      </div>
      <div class="header-right">
        <span class="cart-icon-status" @click="showCartSheet = true">
          🛍️
          <span v-if="cartTotalItems > 0" class="cart-count-badge">{{ cartTotalItems }}</span>
        </span>
      </div>
    </header>

    <!-- Search Bar -->
    <section class="search-section">
      <div class="search-wrapper">
        <span class="search-icon">🔍</span>
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Mahsulotlarni qidirish..." 
          class="search-input"
        />
        <button v-if="searchQuery" @click="searchQuery = ''" class="search-clear">×</button>
      </div>
    </section>

    <!-- Product Grid -->
    <main class="product-grid">
      <div 
        v-for="product in filteredProducts" 
        :key="product.id"
        class="product-card"
        :class="{ 'out-of-stock': product.stock === 0 }"
      >
        <!-- Custom Graphic Image Representation -->
        <div class="product-image-container" :class="getGraphicClass(product)">
          <span class="product-emoji">{{ getProductEmoji(product.name) }}</span>
          <div class="glow-effect"></div>
        </div>

        <!-- Product Details -->
        <div class="product-details">
          <h3 class="product-title">{{ product.name }}</h3>
          
          <!-- Stock Warning -->
          <div class="stock-status" :class="product.stock <= 5 ? 'stock-low' : 'stock-normal'">
            Omborda: {{ product.stock }} dona
          </div>
          
          <div class="price-row">
            <span class="product-price">{{ formatCurrency(product.price) }} UZS</span>
            
            <!-- Quantity Stepper / Add Action -->
            <div class="stepper-action">
              <div v-if="getCartQty(product.id) > 0" class="stepper">
                <button @click="removeFromCart(product)" class="step-btn">-</button>
                <span class="step-val">{{ getCartQty(product.id) }}</span>
                <button @click="addToCart(product)" class="step-btn" :disabled="getCartQty(product.id) >= product.stock">+</button>
              </div>
              <button 
                v-else 
                @click="addToCart(product)" 
                class="btn btn-primary btn-sm btn-add"
                :disabled="product.stock === 0"
              >
                + Qo'shish
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Floating Bottom Sheet (Cart) -->
    <div 
      v-if="showCartSheet && cartTotalItems > 0" 
      class="cart-overlay animate-fade-in"
      @click.self="showCartSheet = false"
    >
      <div class="cart-bottom-sheet animate-slide-up">
        <!-- Grabber bar -->
        <div class="sheet-grabber" @click="showCartSheet = false"></div>
        
        <div class="sheet-header">
          <h2 class="sheet-title">Xarid Savatchasi</h2>
          <button @click="clearCart" class="btn-clear-cart">Tozalash</button>
        </div>

        <!-- Cart Items List -->
        <div class="cart-items-container">
          <div 
            v-for="item in cartItemsDetails" 
            :key="item.id"
            class="cart-item-row"
          >
            <div class="item-left">
              <span class="item-emoji">{{ getProductEmoji(item.name) }}</span>
              <div>
                <div class="item-name">{{ item.name }}</div>
                <div class="item-unit-price">{{ formatCurrency(item.price) }} UZS</div>
              </div>
            </div>
            
            <div class="item-right">
              <div class="stepper">
                <button @click="decreaseCartItem(item)" class="step-btn">-</button>
                <span class="step-val">{{ item.qty }}</span>
                <button @click="increaseCartItem(item)" class="step-btn" :disabled="item.qty >= item.stock">+</button>
              </div>
              <div class="item-total-cost">
                {{ formatCurrency(item.price * item.qty) }} UZS
              </div>
            </div>
          </div>
        </div>

        <!-- Cart Summary / Destination -->
        <div class="cart-summary-section">
          <!-- Assign Target Dropdown -->
          <div class="assign-section">
            <label for="assign-select" class="assign-label">Buyurtmani biriktirish:</label>
            <select 
              id="assign-select" 
              v-model="state.cart.assignedPsId"
              class="assign-dropdown"
            >
              <option value="" disabled selected>Konsolni tanlang...</option>
              <option value="direct">💰 To'g'ridan-to'g'ri sotuv (Konsolsiz)</option>
              <optgroup label="Faol Konsollar">
                <option 
                  v-for="ps in activePlaystations" 
                  :key="ps.id" 
                  :value="ps.id"
                >
                  🎮 {{ ps.name }} ({{ ps.type }})
                </option>
              </optgroup>
            </select>
          </div>

          <div class="totals-row">
            <span class="totals-label">Jami summa:</span>
            <span class="totals-value">{{ formatCurrency(cartTotalPrice) }} UZS</span>
          </div>

          <!-- Checkout Button -->
          <button 
            @click="handleCheckout" 
            class="btn btn-success checkout-btn"
            :disabled="!state.cart.assignedPsId"
          >
            Sotuvni tasdiqlash
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useAppStore } from '../store/AppStore'

export default {
  name: 'ScreenShop',
  emits: ['navigate'],
  setup() {
    const { state, addToCart, removeFromCart, clearCart, checkoutCart } = useAppStore()

    const searchQuery = ref('')
    const showCartSheet = ref(false)

    const formatCurrency = (value) => {
      return new Intl.NumberFormat('uz-UZ').format(value)
    }

    const getProductEmoji = (name) => {
      if (!name) return '🥤'
      const lower = name.toLowerCase()
      if (lower.includes('coke') || lower.includes('coca')) return '🥤'
      if (lower.includes('red bull')) return '⚡'
      if (lower.includes('tea') || lower.includes('choy')) return '🍵'
      if (lower.includes('coffee') || lower.includes('kofe')) return '☕'
      if (lower.includes('hot dog') || lower.includes('hotdog')) return '🌭'
      return '🥤'
    }

    const getGraphicClass = (product) => {
      if (!product || !product.name) return 'graphic-default'
      const lower = product.name.toLowerCase()
      if (lower.includes('coke') || lower.includes('coca')) return 'graphic-coke'
      if (lower.includes('red bull')) return 'graphic-redbull'
      if (lower.includes('tea')) return 'graphic-tea'
      if (lower.includes('coffee')) return 'graphic-coffee'
      if (lower.includes('hot dog') || lower.includes('hotdog')) return 'graphic-hotdog'
      return 'graphic-default'
    }

    const filteredProducts = computed(() => {
      const q = searchQuery.value.trim().toLowerCase()
      if (!q) return state.products
      return state.products.filter(p => p.name.toLowerCase().includes(q))
    })

    const getCartQty = (productId) => {
      const item = state.cart.items.find(i => i.productId === productId)
      return item ? item.qty : 0
    }

    const cartTotalItems = computed(() => {
      return state.cart.items.reduce((sum, item) => sum + item.qty, 0)
    })

    const cartItemsDetails = computed(() => {
      return state.cart.items.map(item => {
        const prod = state.products.find(p => p.id === item.productId)
        return {
          ...prod,
          qty: item.qty
        }
      }).filter(Boolean)
    })

    const cartTotalPrice = computed(() => {
      return cartItemsDetails.value.reduce((sum, item) => sum + (item.price * item.qty), 0)
    })

    const activePlaystations = computed(() => {
      return state.playstations.filter(ps => ps.status === 'active')
    })

    const increaseCartItem = (product) => {
      addToCart(product)
    }

    const decreaseCartItem = (product) => {
      removeFromCart(product)
    }

    const handleCheckout = () => {
      checkoutCart()
      showCartSheet.value = false
    }

    return {
      state,
      searchQuery,
      showCartSheet,
      filteredProducts,
      getCartQty,
      cartTotalItems,
      cartItemsDetails,
      cartTotalPrice,
      activePlaystations,
      formatCurrency,
      getProductEmoji,
      getGraphicClass,
      addToCart,
      removeFromCart,
      clearCart,
      increaseCartItem,
      decreaseCartItem,
      handleCheckout
    }
  }
}
</script>

<style scoped>
.screen-shop {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* Header */
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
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

.cart-icon-status {
  font-size: 20px;
  cursor: pointer;
  position: relative;
  display: inline-flex;
  padding: 4px;
}

.cart-count-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  background: var(--accent-rose);
  color: white;
  font-size: 9px;
  font-weight: 700;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid white;
}

/* Search Section */
.search-section {
  width: 100%;
}

.search-wrapper {
  display: flex;
  align-items: center;
  background: var(--bg-secondary);
  border: 1px solid var(--border-light);
  border-radius: 12px;
  padding: 8px 12px;
  position: relative;
}

.search-icon {
  font-size: 13px;
  color: var(--text-tertiary);
  margin-right: 8px;
}

.search-input {
  border: none;
  background: transparent;
  width: 100%;
  font-size: 13px;
  outline: none;
  color: var(--text-primary);
}

.search-clear {
  border: none;
  background: none;
  font-size: 16px;
  color: var(--text-tertiary);
  cursor: pointer;
  padding: 0 4px;
}

/* Product Grid */
.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.product-card {
  background: white;
  border-radius: 20px;
  border: 1px solid rgba(0, 0, 0, 0.04);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s;
}

.product-card:hover {
  transform: translateY(-2px);
}

.product-card.out-of-stock {
  opacity: 0.6;
}

/* Graphic Representational Image */
.product-image-container {
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.product-emoji {
  font-size: 36px;
  z-index: 2;
}

.glow-effect {
  position: absolute;
  width: 70px;
  height: 70px;
  border-radius: 50%;
  filter: blur(16px);
  opacity: 0.25;
  z-index: 1;
}

.graphic-coke {
  background: linear-gradient(135deg, #FFEDED 0%, #FFD1D1 100%);
}
.graphic-coke .glow-effect {
  background: #FF0000;
}

.graphic-redbull {
  background: linear-gradient(135deg, #E6F0FF 0%, #BFDBFE 100%);
}
.graphic-redbull .glow-effect {
  background: #3B82F6;
}

.graphic-tea {
  background: linear-gradient(135deg, #ECFDF5 0%, #A7F3D0 100%);
}
.graphic-tea .glow-effect {
  background: #10B981;
}

.graphic-coffee {
  background: linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%);
}
.graphic-coffee .glow-effect {
  background: #D97706;
}

.graphic-hotdog {
  background: linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%);
}
.graphic-hotdog .glow-effect {
  background: #F97316;
}

.graphic-default {
  background: var(--bg-tertiary);
}

/* Product Details */
.product-details {
  padding: 10px 12px 12px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.product-title {
  font-family: var(--font-header);
  font-weight: 700;
  font-size: 13px;
  color: var(--text-primary);
  margin-bottom: 3px;
  height: 18px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stock-status {
  font-size: 9px;
  font-weight: 500;
  margin-bottom: 10px;
}

.stock-low {
  color: var(--accent-rose);
}

.stock-normal {
  color: var(--text-tertiary);
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.product-price {
  font-family: var(--font-header);
  font-weight: 700;
  font-size: 12px;
  color: var(--text-primary);
}

.stepper-action {
  display: flex;
}

.btn-add {
  padding: 5px 10px;
  font-size: 10px;
  border-radius: 8px;
}

/* Stepper Component */
.stepper {
  display: flex;
  align-items: center;
  background: var(--bg-tertiary);
  border-radius: 8px;
  padding: 2px;
}

.step-btn {
  background: none;
  border: none;
  font-size: 14px;
  font-weight: 700;
  color: var(--text-secondary);
  width: 22px;
  height: 22px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  transition: background 0.2s;
}

.step-btn:hover:not(:disabled) {
  background: rgba(0, 0, 0, 0.05);
}

.step-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.step-val {
  font-size: 11px;
  font-weight: 700;
  min-width: 18px;
  text-align: center;
}

/* Cart Overlay & Sheet */
.cart-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1001;
  display: flex;
  align-items: flex-end;
}

.cart-bottom-sheet {
  width: 100%;
  background: white;
  border-top-left-radius: 24px;
  border-top-right-radius: 24px;
  padding: 16px;
  box-shadow: 0 -10px 25px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  max-height: 80%;
}

.sheet-grabber {
  width: 40px;
  height: 4px;
  background: var(--bg-tertiary);
  border-radius: 2px;
  margin: 0 auto 12px;
  cursor: pointer;
}

.sheet-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.sheet-title {
  font-family: var(--font-header);
  font-size: 16px;
  font-weight: 700;
}

.btn-clear-cart {
  background: none;
  border: none;
  font-size: 11px;
  color: var(--accent-rose);
  font-weight: 600;
  cursor: pointer;
}

.cart-items-container {
  overflow-y: auto;
  max-height: 250px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 16px;
}

.cart-item-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--bg-tertiary);
}

.item-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.item-emoji {
  font-size: 24px;
  background: var(--bg-secondary);
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-name {
  font-size: 12px;
  font-weight: 700;
}

.item-unit-price {
  font-size: 10px;
  color: var(--text-tertiary);
}

.item-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.item-total-cost {
  font-family: var(--font-header);
  font-size: 12px;
  font-weight: 700;
  min-width: 70px;
  text-align: right;
}

/* Checkout Summary Section */
.cart-summary-section {
  background: var(--bg-secondary);
  border-radius: 16px;
  padding: 12px;
  border: 1px solid var(--border-light);
}

.assign-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;
}

.assign-label {
  font-size: 10px;
  font-weight: 600;
  color: var(--text-secondary);
}

.assign-dropdown {
  background: white;
  border: 1px solid var(--bg-tertiary);
  border-radius: 8px;
  padding: 8px;
  font-size: 12px;
  color: var(--text-primary);
  font-family: var(--font-body);
  outline: none;
  cursor: pointer;
}

.totals-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  font-size: 13px;
}

.totals-label {
  font-weight: 500;
  color: var(--text-secondary);
}

.totals-value {
  font-family: var(--font-header);
  font-weight: 800;
  font-size: 16px;
  color: var(--accent-emerald-dark);
}

.checkout-btn {
  width: 100%;
}

.checkout-btn:disabled {
  background: var(--text-tertiary);
  cursor: not-allowed;
  opacity: 0.5;
  box-shadow: none;
}
</style>
