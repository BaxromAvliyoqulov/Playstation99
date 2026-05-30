<template>
  <div class="app-root">
    <!-- Screen Content -->
    <div class="screen-content">
      <ScreenHome v-if="activeScreen === 'home'" @navigate="navigate" />
      <ScreenShop v-else-if="activeScreen === 'shop'" @navigate="navigate" />
      <ScreenAnalytics v-else-if="activeScreen === 'analytics'" />
      <ScreenSettings v-else-if="activeScreen === 'settings'" />
    </div>

    <!-- Bottom Navigation -->
    <nav class="bottom-nav shadow-premium-nav">
      <button @click="activeScreen = 'home'" class="nav-item" :class="{ active: activeScreen === 'home' }">
        <div class="nav-icon-container">
          <svg class="nav-svg home-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 12h4m-2-2v4m5-2h.01M17 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <span class="nav-label">Asosiy</span>
      </button>

      <button @click="activeScreen = 'shop'" class="nav-item" :class="{ active: activeScreen === 'shop' }">
        <div class="nav-icon-container">
          <svg class="nav-svg shop-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <span class="nav-label">Do'kon</span>
      </button>

      <button @click="activeScreen = 'analytics'" class="nav-item" :class="{ active: activeScreen === 'analytics' }">
        <div class="nav-icon-container">
          <svg class="nav-svg analytics-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10a2 2 0 01-2 2h-2a2 2 0 01-2-2z" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <span class="nav-label">Analitika</span>
      </button>

      <button @click="activeScreen = 'settings'" class="nav-item" :class="{ active: activeScreen === 'settings' }">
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
</template>

<script>
import { ref } from 'vue'
import ScreenHome from './components/ScreenHome.vue'
import ScreenShop from './components/ScreenShop.vue'
import ScreenAnalytics from './components/ScreenAnalytics.vue'
import ScreenSettings from './components/ScreenSettings.vue'

export default {
  name: 'App',
  components: { ScreenHome, ScreenShop, ScreenAnalytics, ScreenSettings },
  setup() {
    const activeScreen = ref('home')
    const navigate = (screen) => { activeScreen.value = screen }
    return { activeScreen, navigate }
  }
}
</script>

<style>
/* App Root — Full screen production layout */
.app-root {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #FAF9F6;
  max-width: 430px;
  margin: 0 auto;
  position: relative;
}

.screen-content {
  flex: 1;
  overflow-y: auto;
  padding-bottom: 80px;
}

/* Bottom Navigation Bar */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 430px;
  height: 72px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 0 4px;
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
  padding: 8px 12px;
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

.nav-item.active { color: #0072FF; }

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

.nav-item.active .home-svg { animation: bounceSvgActive 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
.nav-item.active .shop-svg { animation: tiltSvgActive 0.6s ease; }
.nav-item.active .analytics-svg { animation: growSvgActive 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
.nav-item.active .settings-svg { animation: spinSvgActive 0.8s ease-out; }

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
</style>
