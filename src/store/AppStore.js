import { reactive, computed, ref, watch } from 'vue'
import { sendSessionEndNotification } from '../services/telegram.js'

// Local storage helpers if needed, but in-memory state is perfect for showcase.
const state = reactive({
  playstations: [
    {
      id: 'ps5_01',
      name: 'PS5 #01',
      type: 'PS5',
      status: 'active',
      startTime: new Date(Date.now() - (1 * 60 * 60 * 1000 + 24 * 60 * 1000 + 15 * 1000)).toISOString(), // 1h 24m 15s ago
      timeLimitMinutes: null, // Open Time
      snacks: [
        { id: 'coke', name: 'Coca-Cola', price: 9000, qty: 2 }
      ],
      elapsedSeconds: 1 * 3600 + 24 * 60 + 15
    },
    {
      id: 'ps4_01',
      name: 'PS4 #01',
      type: 'PS4',
      status: 'empty',
      startTime: null,
      timeLimitMinutes: null,
      snacks: [],
      elapsedSeconds: 0
    },
    {
      id: 'ps4_02',
      name: 'PS4 #02',
      type: 'PS4',
      status: 'active',
      startTime: new Date(Date.now() - (45 * 60 * 1000 + 12 * 1000)).toISOString(), // 45m 12s ago
      timeLimitMinutes: 120, // 2 hours
      snacks: [
        { id: 'tea', name: 'Tea (Kuk)', price: 5000, qty: 1 },
        { id: 'hotdog', name: 'Hot Dog', price: 18000, qty: 1 }
      ],
      elapsedSeconds: 45 * 60 + 12
    },
    {
      id: 'ps3_01',
      name: 'PS3 #01',
      type: 'PS3',
      status: 'active',
      startTime: new Date(Date.now() - (2 * 60 * 60 * 1000 + 10 * 60 * 1000 + 5 * 1000)).toISOString(), // 2h 10m 5s ago
      timeLimitMinutes: 135, // 2h 15m (close to finish)
      snacks: [
        { id: 'redbull', name: 'Red Bull', price: 22000, qty: 1 }
      ],
      elapsedSeconds: 2 * 3600 + 10 * 60 + 5
    },
    {
      id: 'ps3_02',
      name: 'PS3 #02',
      type: 'PS3',
      status: 'empty',
      startTime: null,
      timeLimitMinutes: null,
      snacks: [],
      elapsedSeconds: 0
    }
  ],
  products: [
    { id: 'coke', name: 'Coca-Cola', price: 9000, stock: 15, category: 'drinks' },
    { id: 'redbull', name: 'Red Bull', price: 22000, stock: 24, category: 'drinks' },
    { id: 'tea', name: 'Tea (Kuk / Qora)', price: 5000, stock: 30, category: 'tea_coffee' },
    { id: 'coffee', name: 'Coffee (Cappuccino)', price: 10000, stock: 20, category: 'tea_coffee' },
    { id: 'hotdog', name: 'Hot Dog', price: 18000, stock: 10, category: 'hotdog' }
  ],
  cart: {
    items: [], // { productId, qty }
    assignedPsId: '' // Playstation ID or 'direct'
  },
  settings: {
    rates: {
      PS5: 30000,
      PS4: 20000,
      PS3: 15000
    },
    warnMinutes: 5
  },
  financials: {
    totalRevenue: 550000, // starting total revenue
    streamAllocation: {
      PS5: 275000,
      PS4: 165000,
      Shop: 110000
    },
    dailyHistory: [
      { day: 'Dush', psRevenue: 280000, shopRevenue: 80000 },
      { day: 'Sesh', psRevenue: 310000, shopRevenue: 95000 },
      { day: 'Chor', psRevenue: 290000, shopRevenue: 75000 },
      { day: 'Pay', psRevenue: 340000, shopRevenue: 110000 },
      { day: 'Jum', psRevenue: 480000, shopRevenue: 150000 },
      { day: 'Shan', psRevenue: 550000, shopRevenue: 180000 },
      { day: 'Yak', psRevenue: 420000, shopRevenue: 130000 }
    ]
  }
})

// Load initial state from LocalStorage if available
const loadSavedState = () => {
  try {
    const saved = localStorage.getItem('playstation99_erp_state')
    if (saved) {
      const parsed = JSON.parse(saved)
      if (parsed) {
        // Correct timers for active consoles based on startTime and current time
        if (parsed.playstations) {
          parsed.playstations.forEach(ps => {
            if (ps.status === 'active' && ps.startTime) {
              const start = new Date(ps.startTime).getTime()
              const now = Date.now()
              const diffSec = Math.floor((now - start) / 1000)
              
              if (ps.timeLimitMinutes) {
                const limitSec = ps.timeLimitMinutes * 60
                ps.elapsedSeconds = Math.max(0, Math.min(limitSec, diffSec))
              } else {
                ps.elapsedSeconds = Math.max(0, diffSec)
              }
            }
          })
        }
        
        // Merge into state reactive object
        if (parsed.playstations) state.playstations = parsed.playstations
        if (parsed.products) state.products = parsed.products
        if (parsed.cart) state.cart = parsed.cart
        if (parsed.settings) state.settings = parsed.settings
        if (parsed.financials) state.financials = parsed.financials
      }
    }
  } catch (e) {
    console.error('LocalStorage load failed:', e)
  }
}

// Invoke load state
loadSavedState()

// Watch state deeply and save to LocalStorage
watch(
  state,
  (newVal) => {
    try {
      localStorage.setItem('playstation99_erp_state', JSON.stringify(newVal))
    } catch (e) {
      console.error('LocalStorage save failed:', e)
    }
  },
  { deep: true }
)

// Timer interval to tick active sessions
let timerInterval = null

export const useAppStore = () => {
  
  // Start the tick interval if not running
  if (!timerInterval) {
    timerInterval = setInterval(() => {
      state.playstations.forEach(ps => {
        if (ps.status === 'active') {
          ps.elapsedSeconds++
        }
      })
    }, 1000)
  }

  // Active status counts
  const activeCount = computed(() => state.playstations.filter(ps => ps.status === 'active').length)
  const emptyCount = computed(() => state.playstations.filter(ps => ps.status === 'empty').length)

  // Get Hourly Rate for console type
  const getRateForType = (type) => {
    return state.settings.rates[type] || 0
  }

  // Calculate current session cost
  const getSessionCost = (ps) => {
    const hourlyRate = getRateForType(ps.type)
    const playCost = (ps.elapsedSeconds / 3600) * hourlyRate
    const snacksCost = ps.snacks.reduce((sum, item) => sum + (item.price * item.qty), 0)
    return Math.round(playCost + snacksCost)
  }

  // Start a console session
  const startSession = (psId, limitMinutes = null) => {
    const ps = state.playstations.find(p => p.id === psId)
    if (ps && ps.status === 'empty') {
      ps.status = 'active'
      ps.startTime = new Date().toISOString()
      ps.timeLimitMinutes = limitMinutes
      ps.elapsedSeconds = 0
      ps.snacks = []
    }
  }

  // Stop a console session (Check out)
  const stopSession = (psId) => {
    const ps = state.playstations.find(p => p.id === psId)
    if (ps && ps.status === 'active') {
      const finalCost = getSessionCost(ps)
      const hourlyRate = getRateForType(ps.type)
      const playCost = Math.round((ps.elapsedSeconds / 3600) * hourlyRate)
      const snacksCost = ps.snacks.reduce((sum, item) => sum + (item.price * item.qty), 0)

      // Send Telegram notification BEFORE resetting state
      sendSessionEndNotification(
        { ...ps, snacks: [...ps.snacks] },
        playCost,
        snacksCost
      )

      // Add to overall revenue
      state.financials.totalRevenue += finalCost

      // Distribute to streams
      if (ps.type === 'PS5') {
        state.financials.streamAllocation.PS5 += playCost
      } else if (ps.type === 'PS4') {
        state.financials.streamAllocation.PS4 += playCost
      } else {
        state.financials.streamAllocation.PS4 += playCost
      }
      state.financials.streamAllocation.Shop += snacksCost

      // Reset console state
      ps.status = 'empty'
      ps.startTime = null
      ps.timeLimitMinutes = null
      ps.elapsedSeconds = 0
      ps.snacks = []
    }
  }

  // POS / Shop cart methods
  const addToCart = (product) => {
    const cartItem = state.cart.items.find(item => item.productId === product.id)
    if (cartItem) {
      if (cartItem.qty < product.stock) {
        cartItem.qty++
      }
    } else {
      if (product.stock > 0) {
        state.cart.items.push({ productId: product.id, qty: 1 })
      }
    }
  }

  const removeFromCart = (product) => {
    const index = state.cart.items.findIndex(item => item.productId === product.id)
    if (index !== -1) {
      const item = state.cart.items[index]
      if (item.qty > 1) {
        item.qty--
      } else {
        state.cart.items.splice(index, 1)
      }
    }
  }

  const clearCart = () => {
    state.cart.items = []
    state.cart.assignedPsId = ''
  }

  const checkoutCart = () => {
    if (state.cart.items.length === 0) return

    const selectedPsId = state.cart.assignedPsId

    // Deduct stock and compile checkout items
    const saleItems = state.cart.items.map(cartItem => {
      const product = state.products.find(p => p.id === cartItem.productId)
      if (product) {
        product.stock = Math.max(0, product.stock - cartItem.qty)
        return {
          id: product.id,
          name: product.name,
          price: product.price,
          qty: cartItem.qty
        }
      }
      return null
    }).filter(Boolean)

    const totalSnackCost = saleItems.reduce((sum, item) => sum + (item.price * item.qty), 0)

    if (selectedPsId === 'direct') {
      // Direct POS sale
      state.financials.totalRevenue += totalSnackCost
      state.financials.streamAllocation.Shop += totalSnackCost
    } else {
      // Assign to console
      const ps = state.playstations.find(p => p.id === selectedPsId)
      if (ps && ps.status === 'active') {
        saleItems.forEach(saleItem => {
          const existingSnack = ps.snacks.find(s => s.id === saleItem.id)
          if (existingSnack) {
            existingSnack.qty += saleItem.qty
          } else {
            ps.snacks.push({
              id: saleItem.id,
              name: saleItem.name,
              price: saleItem.price,
              qty: saleItem.qty
            })
          }
        })
      }
    }

    clearCart()
  }

  // Settings methods
  const updateConsoleRate = (type, rate) => {
    if (state.settings.rates[type] !== undefined) {
      state.settings.rates[type] = Number(rate)
    }
  }

  const updateProductPrice = (productId, newPrice) => {
    const product = state.products.find(p => p.id === productId)
    if (product) {
      product.price = Number(newPrice)
    }
  }

  const deleteProduct = (productId) => {
    const index = state.products.findIndex(p => p.id === productId)
    if (index !== -1) {
      state.products.splice(index, 1)
    }
  }

  const addProduct = (name, price, stock, category = 'drinks') => {
    const id = name.toLowerCase().replace(/\s+/g, '_') + '_' + Date.now()
    state.products.push({
      id,
      name,
      price: Number(price),
      stock: Number(stock),
      category
    })
  }

  return {
    state,
    activeCount,
    emptyCount,
    getRateForType,
    getSessionCost,
    startSession,
    stopSession,
    addToCart,
    removeFromCart,
    clearCart,
    checkoutCart,
    updateConsoleRate,
    updateProductPrice,
    deleteProduct,
    addProduct
  }
}
