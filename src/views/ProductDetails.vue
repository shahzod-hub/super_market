<template>
  <div class="details-page">
    <AppHeader />

    <main class="details-content">
      <p v-if="loading" class="state">Mahsulot yuklanmoqda...</p>
      <p v-else-if="errorMessage" class="state error" role="alert">{{ errorMessage }}</p>
      <article v-else-if="product" class="details-card">
        <div class="details-image">
          <img
            v-if="product.image && !imageError"
            :src="product.image"
            :alt="product.name"
            @error="imageError = true"
          />
          <span v-else>{{ initials(product.name) }}</span>
        </div>
        <section class="details-copy">
          <p class="eyebrow">MAHSULOT TAFSILOTLARI</p>
          <h1>{{ product.name }}</h1>
          <p class="description">{{ description || 'Mahsulot tavsifi kiritilmagan.' }}</p>
          <strong class="price">{{ formatPrice(product.price) }} so'm</strong>
          <p class="stock">Omborda: {{ product.quantity }} dona</p>
        </section>
      </article>
    </main>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import { productsApi, normalizeProduct, resolveApiError } from '../api.js'
import { readProductDetails } from '../productDetails.js'

const route = useRoute()
const product = ref(null)
const description = ref('')
const loading = ref(true)
const imageError = ref(false)
const errorMessage = ref('')

function initials(name) {
  return name ? name.trim().slice(0, 2).toUpperCase() : '??'
}

function formatPrice(price) {
  return new Intl.NumberFormat('uz-UZ').format(price ?? 0)
}

async function fetchProduct() {
  loading.value = true
  errorMessage.value = ''
  imageError.value = false

  try {
    const response = await productsApi.get(`/products/getById/${route.params.id}`)
    if (!response.data) throw new Error('Mahsulot topilmadi.')
    product.value = normalizeProduct(response.data)
    description.value = readProductDetails(response.data.image)
  } catch (error) {
    console.error('Mahsulot tafsilotlarini yuklashda xato:', error)
    errorMessage.value = resolveApiError(error, 'Mahsulot tafsilotlarini yuklab bo‘lmadi.')
  } finally {
    loading.value = false
  }
}

onMounted(fetchProduct)
</script>

<style scoped>
.details-page{min-height:100vh;background:#f7f5f1;color:#171717;font-family:'DM Sans',sans-serif}
.details-header{max-width:1120px;margin:0 auto;padding:24px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #e5e0d8}
.brand{font:800 25px Manrope;text-decoration:none;color:#171717;letter-spacing:-1px}.brand span{color:#ff6235}
.back-link{color:#171717;text-decoration:none;font-size:14px;font-weight:700}
.details-content{max-width:1120px;margin:48px auto;padding:0 24px}
.details-card{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:42px;align-items:start;background:#fff;border:1px solid #e5e0d8;border-radius:20px;padding:24px}
.details-image{min-height:420px;display:grid;place-items:center;overflow:hidden;border-radius:15px;background:#eeebe5}
.details-image img{width:100%;height:100%;min-height:420px;object-fit:contain}
.details-image span{font:800 56px Manrope;color:#aaa39a}
.details-copy{padding:16px 8px}
.eyebrow{font-size:11px;letter-spacing:.16em;font-weight:800;color:#ff6235;margin:0 0 12px}
.details-copy h1{font:800 clamp(30px,4vw,44px)/1.1 Manrope;letter-spacing:-1.5px;margin:0 0 22px}
.description{color:#625e58;font-size:16px;line-height:1.75;white-space:pre-wrap;margin:0 0 28px}
.price{display:block;font-size:24px}
.stock{color:#77736d;font-size:13px}
.state{text-align:center;padding:70px 20px;color:#77736d}
.error{color:#c44734}
@media(max-width:760px){.details-header{padding:18px 16px}.details-content{margin:24px auto;padding:0 16px}.details-card{grid-template-columns:1fr;gap:22px;padding:14px}.details-image,.details-image img{min-height:280px}.details-copy{padding:4px 6px 12px}}
</style>