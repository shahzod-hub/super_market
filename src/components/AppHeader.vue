<template>
  <header class="site-header">
    <div class="header-inner">
      <RouterLink to="/" class="brand">velox<span>.</span></RouterLink>

      <div v-if="searchable" class="search-box">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/></svg>
        <input :value="modelValue" type="text" placeholder="Mahsulot qidirish..." @input="$emit('update:modelValue',$event.target.value)" />
      </div>
      <div v-else class="header-space"></div>

      <nav class="nav-actions">
        <div class="nav-links" :class="{ open: menuOpen }" @click="menuOpen = false">
          <RouterLink to="/" class="nav-link" exact-active-class="active">Bosh sahifa</RouterLink>
          <RouterLink to="/about" class="nav-link" active-class="active">Biz haqimizda</RouterLink>
          <RouterLink to="/favorites" class="nav-link fav-link" active-class="active">
            Saralanganlar<b v-if="favoritesCount">{{ favoritesCount }}</b>
          </RouterLink>
          <RouterLink to="/orders" class="nav-link" active-class="active">Buyurtmalarim</RouterLink>
          <RouterLink to="/signIn" class="nav-link" active-class="active">Kirish</RouterLink>
        </div>

        <NotificationBell />

        <RouterLink to="/order" class="cart-link" aria-label="Savat">
          <svg viewBox="0 0 24 24"><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
          <span>Savat</span><b v-if="cartCount">{{ cartCount }}</b>
        </RouterLink>

        <button class="burger" type="button" aria-label="Menyu" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
          <span></span><span></span><span></span>
        </button>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { cartCount, favoritesCount } from '../cart.js'
import NotificationBell from './NotificationBell.vue'

defineProps({ searchable: { type: Boolean, default: false }, modelValue: { type: String, default: '' } })
defineEmits(['update:modelValue'])

const menuOpen = ref(false)
</script>

<style scoped>
.site-header{position:sticky;top:0;z-index:30;background:rgba(247,245,241,.95);backdrop-filter:blur(18px);border-bottom:1px solid var(--line)}
.header-inner{max-width:1240px;height:76px;margin:auto;padding:0 28px;display:flex;align-items:center;gap:34px}
.brand{font:800 27px/1 Manrope,sans-serif;text-decoration:none;letter-spacing:-1.5px;white-space:nowrap}
.brand span{color:var(--accent)}
.search-box{height:42px;max-width:510px;flex:1;display:flex;align-items:center;gap:10px;padding:0 14px;background:#fff;border:1px solid var(--line);border-radius:12px}
.search-box svg{width:18px;flex:none;fill:none;stroke:#77736d;stroke-width:1.8}
.search-box input{width:100%;border:0;outline:0;background:transparent;color:var(--ink);font-size:14px}
.header-space{flex:1}
.nav-actions{display:flex;align-items:center;gap:22px;margin-left:auto}
.nav-links{display:flex;align-items:center;gap:22px}
.nav-link{text-decoration:none;font-size:14px;font-weight:600;white-space:nowrap}
.nav-link:hover,.nav-link.active{color:var(--accent)}
.fav-link{display:inline-flex;align-items:center;gap:8px}
.fav-link b{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:var(--accent);color:#fff;font-size:11px}
.cart-link{position:relative;display:flex;align-items:center;gap:8px;text-decoration:none;background:var(--ink);color:#fff;padding:11px 15px;border-radius:11px;font-size:13px;font-weight:700;min-height:44px}
.cart-link svg{width:18px;fill:none;stroke:currentColor;stroke-width:1.8}
.cart-link b{position:absolute;right:-7px;top:-7px;min-width:20px;height:20px;border-radius:50%;display:grid;place-items:center;background:var(--accent);font-size:11px;border:2px solid var(--paper)}

/* burger tugma: kompyuterda ko'rinmaydi */
.burger{display:none;width:44px;height:44px;padding:0;border:1px solid var(--line);background:#fff;border-radius:11px;flex-direction:column;justify-content:center;align-items:center;gap:5px;cursor:pointer}
.burger span{width:20px;height:2px;background:var(--ink);border-radius:2px}

@media(max-width:850px){
  .header-inner{gap:14px}
  .nav-actions{gap:10px}
  .cart-link span{display:none}
  .search-box{max-width:none}
  .burger{display:flex}
  .nav-links{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;align-items:stretch;gap:0;background:var(--paper);border-bottom:1px solid var(--line);padding:8px 16px 14px;box-shadow:0 18px 30px rgba(0,0,0,.08)}
  .nav-links.open{display:flex}
  .nav-link{padding:14px 4px;font-size:16px;border-bottom:1px solid var(--line)}
  .nav-link:last-child{border-bottom:0}
}
@media(max-width:560px){
  .header-inner{height:auto;min-height:70px;padding:12px 16px;flex-wrap:wrap}
  .search-box{order:3;flex-basis:100%}
}
</style>