<template>
  <div class="showcase-container animate-fade-in">
    <!-- Showcase Header -->
    <header class="showcase-header">
      <h1 class="showcase-title">🕹️ Playstation GameZone ERP</h1>
      <p class="showcase-subtitle">
        Boutique Playstation zallari va GameZone klublari uchun mo'ljallangan yuqori toifadagi boshqaruv tizimi. 
        Telegram Mini App formatida, premium Glassmorphism va Soft-UI interfeysi bilan.
      </p>

      <!-- Mode Selector -->
      <div class="showcase-controls">
        <button 
          @click="presentationMode = 'canvas'" 
          class="showcase-tab" 
          :class="{ active: presentationMode === 'canvas' }"
        >
          📱 Figma Canvas Mode (4ta Ekran Yonma-yon)
        </button>
        <button 
          @click="presentationMode = 'emulator'" 
          class="showcase-tab" 
          :class="{ active: presentationMode === 'emulator' }"
        >
          🎮 Emulator Mode (Interaktiv Sinov)
        </button>
      </div>
    </header>

    <!-- FIGMA CANVAS MODE (All 4 screens side-by-side) -->
    <main v-if="presentationMode === 'canvas'" class="phone-grid">
      <!-- Phone 1: ASOSIY -->
      <div class="phone-wrapper">
        <div class="phone-label-badge">SCREEN 1: ASOSIY SAHIFA</div>
        <div class="phone-frame">
          <div class="phone-notch"></div>
          <div class="phone-screen">
            <ScreenHome @navigate="emulatorNavigate" />
          </div>
          <!-- Bottom Glass Nav -->
          <nav class="phone-nav-bar glass-nav shadow-premium-nav">
            <button class="nav-item active">
              <div class="nav-icon-container">
                <svg class="nav-svg home-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M6 12h4m-2-2v4m5-2h.01M17 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Asosiy</span>
            </button>
            <button class="nav-item">
              <div class="nav-icon-container">
                <svg class="nav-svg shop-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Do'kon</span>
            </button>
            <button class="nav-item">
              <div class="nav-icon-container">
                <svg class="nav-svg analytics-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10a2 2 0 01-2 2h-2a2 2 0 01-2-2z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Analitika</span>
            </button>
            <button class="nav-item">
              <div class="nav-icon-container">
                <svg class="nav-svg settings-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="12" cy="12" r="3" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Nastroyka</span>
            </button>
          </nav>
        </div>
      </div>

      <!-- Phone 2: DO'KON -->
      <div class="phone-wrapper">
        <div class="phone-label-badge">SCREEN 2: DO'KON (POS)</div>
        <div class="phone-frame">
          <div class="phone-notch"></div>
          <div class="phone-screen">
            <ScreenShop @navigate="emulatorNavigate" />
          </div>
          <!-- Bottom Glass Nav -->
          <nav class="phone-nav-bar glass-nav shadow-premium-nav">
            <button class="nav-item">
              <div class="nav-icon-container">
                <svg class="nav-svg home-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M6 12h4m-2-2v4m5-2h.01M17 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Asosiy</span>
            </button>
            <button class="nav-item active">
              <div class="nav-icon-container">
                <svg class="nav-svg shop-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Do'kon</span>
            </button>
            <button class="nav-item">
              <div class="nav-icon-container">
                <svg class="nav-svg analytics-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10a2 2 0 01-2 2h-2a2 2 0 01-2-2z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Analitika</span>
            </button>
            <button class="nav-item">
              <div class="nav-icon-container">
                <svg class="nav-svg settings-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="12" cy="12" r="3" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Nastroyka</span>
            </button>
          </nav>
        </div>
      </div>

      <!-- Phone 3: ANALITIKA -->
      <div class="phone-wrapper">
        <div class="phone-label-badge">SCREEN 3: ADMIN (ANALITIKA)</div>
        <div class="phone-frame">
          <div class="phone-notch"></div>
          <div class="phone-screen">
            <ScreenAnalytics />
          </div>
          <!-- Bottom Glass Nav -->
          <nav class="phone-nav-bar glass-nav shadow-premium-nav">
            <button class="nav-item">
              <div class="nav-icon-container">
                <svg class="nav-svg home-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M6 12h4m-2-2v4m5-2h.01M17 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Asosiy</span>
            </button>
            <button class="nav-item">
              <div class="nav-icon-container">
                <svg class="nav-svg shop-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Do'kon</span>
            </button>
            <button class="nav-item active">
              <div class="nav-icon-container">
                <svg class="nav-svg analytics-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10a2 2 0 01-2 2h-2a2 2 0 01-2-2z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Analitika</span>
            </button>
            <button class="nav-item">
              <div class="nav-icon-container">
                <svg class="nav-svg settings-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="12" cy="12" r="3" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Nastroyka</span>
            </button>
          </nav>
        </div>
      </div>

      <!-- Phone 4: NASTROYKA -->
      <div class="phone-wrapper">
        <div class="phone-label-badge">SCREEN 4: NASTROYKA</div>
        <div class="phone-frame">
          <div class="phone-notch"></div>
          <div class="phone-screen">
            <ScreenSettings />
          </div>
          <!-- Bottom Glass Nav -->
          <nav class="phone-nav-bar glass-nav shadow-premium-nav">
            <button class="nav-item">
              <div class="nav-icon-container">
                <svg class="nav-svg home-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M6 12h4m-2-2v4m5-2h.01M17 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Asosiy</span>
            </button>
            <button class="nav-item">
              <div class="nav-icon-container">
                <svg class="nav-svg shop-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Do'kon</span>
            </button>
            <button class="nav-item">
              <div class="nav-icon-container">
                <svg class="nav-svg analytics-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10a2 2 0 01-2 2h-2a2 2 0 01-2-2z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Analitika</span>
            </button>
            <button class="nav-item active">
              <div class="nav-icon-container">
                <svg class="nav-svg settings-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="12" cy="12" r="3" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Nastroyka</span>
            </button>
          </nav>
        </div>
      </div>
    </main>

    <!-- INTERACTIVE EMULATOR MODE (Single Phone + Tutorial Controls) -->
    <main v-else class="single-emulator-container">
      <!-- Instructions & Shared State Highlights -->
      <section class="instructions-panel">
        <h2 class="instructions-title">💡 Sinov Qo'llanmasi</h2>
        
        <div class="instruction-step">
          1. 🕹️ <strong>Asosiy sahifada</strong> konsol ostidagi <strong>Start</strong> tugmasini bosib o'yin vaqtini ishga tushiring.
        </div>
        <div class="instruction-step">
          2. ⚡ <strong>Asosiy sahifa</strong> yuqorisidagi <strong>⚡ Tezkor</strong> tugmasi orqali tezkor ishga tushirish panelini oching.
        </div>
        <div class="instruction-step">
          3. 🛒 <strong>Do'kondan</strong> mahsulotlarni tanlab faol konsollardan biriga biriktiring.
        </div>
        <div class="instruction-step">
          4. 🕹️ Konsolda <strong>🛑 Stop</strong> tugmasini bossangiz, jami o'yin vaqti va do'kon xarajatlari jamlanib yagona <strong>Kvitansiya</strong> taqdim etiladi.
        </div>
      </section>

      <!-- Single Interactive Phone -->
      <div class="phone-wrapper">
        <div class="phone-label-badge">LIVE TG MINI APP EMULATOR</div>
        <div class="phone-frame">
          <div class="phone-notch"></div>
          
          <div class="phone-screen">
            <ScreenHome v-if="emulatorActiveScreen === 'home'" @navigate="emulatorNavigate" />
            <ScreenShop v-else-if="emulatorActiveScreen === 'shop'" @navigate="emulatorNavigate" />
            <ScreenAnalytics v-else-if="emulatorActiveScreen === 'analytics'" />
            <ScreenSettings v-else-if="emulatorActiveScreen === 'settings'" />
          </div>

          <!-- Bottom Glass Nav (Dynamic elevated active button) -->
          <nav class="phone-nav-bar glass-nav shadow-premium-nav">
            <button 
              @click="emulatorActiveScreen = 'home'" 
              class="nav-item" 
              :class="{ active: emulatorActiveScreen === 'home' }"
            >
              <div class="nav-icon-container">
                <svg class="nav-svg home-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M6 12h4m-2-2v4m5-2h.01M17 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Asosiy</span>
            </button>
            <button 
              @click="emulatorActiveScreen = 'shop'" 
              class="nav-item" 
              :class="{ active: emulatorActiveScreen === 'shop' }"
            >
              <div class="nav-icon-container">
                <svg class="nav-svg shop-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Do'kon</span>
            </button>
            <button 
              @click="emulatorActiveScreen = 'analytics'" 
              class="nav-item" 
              :class="{ active: emulatorActiveScreen === 'analytics' }"
            >
              <div class="nav-icon-container">
                <svg class="nav-svg analytics-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10a2 2 0 01-2 2h-2a2 2 0 01-2-2z" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Analitika</span>
            </button>
            <button 
              @click="emulatorActiveScreen = 'settings'" 
              class="nav-item" 
              :class="{ active: emulatorActiveScreen === 'settings' }"
            >
              <div class="nav-icon-container">
                <svg class="nav-svg settings-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="12" cy="12" r="3" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="nav-label">Nastroyka</span>
            </button>
          </nav>
        </div>
      </div>
    </main>

    <!-- Design System Showcase Card -->
    <section class="design-system-spec glass-panel">
      <h2 class="ds-title">🎨 Design System Reference & Style Guide</h2>
      <div class="ds-grid">
        <div class="ds-color-col">
          <h3 class="ds-sub-title">Color Palette</h3>
          <div class="color-swatches">
            <div class="swatch-item">
              <div class="swatch-color" style="background-color: #FAF9F6; border: 1px solid #E5E7EB;"></div>
              <span>Cream (#FAF9F6)</span>
            </div>
            <div class="swatch-item">
              <div class="swatch-color" style="background-color: #10B981;"></div>
              <span>Emerald (#10B981)</span>
            </div>
            <div class="swatch-item">
              <div class="swatch-color" style="background-color: #2563EB;"></div>
              <span>Blue (#2563EB)</span>
            </div>
            <div class="swatch-item">
              <div class="swatch-color" style="background-color: #1F2937;"></div>
              <span>Dark Grey (#1F2937)</span>
            </div>
            <div class="swatch-item">
              <div class="swatch-color" style="background-color: #F97316;"></div>
              <span>Orange (#F97316)</span>
            </div>
          </div>
        </div>

        <div class="ds-font-col">
          <h3 class="ds-sub-title">Typography & Layout</h3>
          <div class="font-specs">
            <p><strong>Primary Font:</strong> Inter (Clean UI readability)</p>
            <p><strong>Header Font:</strong> Outfit (Elegant, geometric SaaS feel)</p>
            <p><strong>Cards:</strong> 28px border-radius, soft dark glassmorphism <code>backdrop-filter</code></p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { ref } from 'vue'
import ScreenHome from './components/ScreenHome.vue'
import ScreenShop from './components/ScreenShop.vue'
import ScreenAnalytics from './components/ScreenAnalytics.vue'
import ScreenSettings from './components/ScreenSettings.vue'

export default {
  name: 'App',
  components: {
    ScreenHome,
    ScreenShop,
    ScreenAnalytics,
    ScreenSettings
  },
  setup() {
    const presentationMode = ref('canvas') // 'canvas' | 'emulator'
    const emulatorActiveScreen = ref('home') // 'home' | 'shop' | 'analytics' | 'settings'

    const emulatorNavigate = (screen) => {
      emulatorActiveScreen.value = screen
      if (presentationMode.value === 'canvas') {
        presentationMode.value = 'emulator'
      }
    }

    return {
      presentationMode,
      emulatorActiveScreen,
      emulatorNavigate
    }
  }
}
</script>

<style>
/* Global components helper within phone */
.phone-wrapper {
  position: relative;
  margin-top: 40px;
}

/* Glassmorphic Phone Navigation Bar - Styled like Pinterest Diamond CTA layout */
.phone-nav-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 72px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 0 4px;
  border-bottom-left-radius: 36px;
  border-bottom-right-radius: 36px;
  z-index: 999;
}

.shadow-premium-nav {
  background: rgba(255, 255, 255, 0.85) !important;
  backdrop-filter: blur(20px) !important;
  -webkit-backdrop-filter: blur(20px) !important;
  border-top: 1px solid rgba(255, 255, 255, 0.4) !important;
  box-shadow: 0 -8px 24px rgba(0, 0, 0, 0.05) !important;
}

.nav-item {
  background: none;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #8E929E;
  cursor: pointer;
  padding: 8px 0;
  border-radius: 12px;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  min-width: 60px;
  height: 100%;
  position: relative;
}

.nav-icon-container {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.nav-svg {
  width: 22px;
  height: 22px;
  stroke: #8E929E;
  transition: all 0.3s ease;
}

.nav-label {
  font-size: 8px;
  font-weight: 700;
  font-family: var(--font-header);
  letter-spacing: 0.1px;
  transition: all 0.3s ease;
  margin-top: 2px;
}

.nav-item.active {
  color: #0072FF;
}

/* Active diamond elevation layout on the active item itself */
.nav-item.active .nav-icon-container {
  width: 44px;
  height: 44px;
  background: linear-gradient(135deg, #00C6FF 0%, #0072FF 100%);
  border: 3px solid #FFFFFF;
  border-radius: 14px;
  transform: translateY(-18px) rotate(45deg);
  box-shadow: 0 8px 18px rgba(0, 114, 255, 0.35);
  z-index: 1001;
}

.nav-item.active .nav-icon-container .nav-svg {
  transform: rotate(-45deg);
  stroke: #FFFFFF !important;
  fill: none !important;
}

.nav-item.active .nav-label {
  opacity: 0;
  transform: translateY(10px);
  pointer-events: none;
}

/* Tab micro-animations (bouncing on the rotated active item) */
.nav-item.active .home-svg {
  animation: bounceSvgActive 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.nav-item.active .shop-svg {
  animation: tiltSvgActive 0.6s ease;
}
.nav-item.active .analytics-svg {
  animation: growSvgActive 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.nav-item.active .settings-svg {
  animation: spinSvgActive 0.8s ease-out;
}

@keyframes bounceSvgActive {
  0%, 100% { transform: rotate(-45deg) translateY(0); }
  50% { transform: rotate(-45deg) translateY(-4px); }
}
@keyframes tiltSvgActive {
  0%, 100% { transform: rotate(-45deg); }
  30% { transform: rotate(-60deg); }
  70% { transform: rotate(-30deg); }
}
@keyframes growSvgActive {
  0%, 100% { transform: rotate(-45deg) scale(1); }
  50% { transform: rotate(-45deg) scaleY(1.25) scaleX(0.85); }
}
@keyframes spinSvgActive {
  0% { transform: rotate(-45deg); }
  100% { transform: rotate(45deg); }
}

/* Design System Spec Section */
.design-system-spec {
  margin-top: 50px;
  border-radius: 24px;
  padding: 24px;
  border: 1px solid rgba(0,0,0,0.03);
}

.ds-title {
  font-family: var(--font-header);
  font-size: 16px;
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.ds-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
}

@media (max-width: 768px) {
  .ds-grid {
    grid-template-columns: 1fr;
  }
}

.ds-sub-title {
  font-family: var(--font-header);
  font-size: 13px;
  font-weight: 700;
  color: var(--text-secondary);
  margin-bottom: 12px;
}

.color-swatches {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.swatch-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 500;
}

.swatch-color {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  box-shadow: var(--shadow-sm);
}

.font-specs {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.6;
}
</style>
