const PRODUCT_DETAILS_PREFIX = 'velox_product_details:'

function getProductDetailsKey(imageUrl) {
  if (typeof imageUrl !== 'string' || !imageUrl.trim()) {
    throw new Error('Mahsulot rasmi topilmadi.')
  }

  return `${PRODUCT_DETAILS_PREFIX}${imageUrl}`
}

export function readProductDetails(imageUrl) {
  if (typeof imageUrl !== 'string' || !imageUrl.trim()) return ''
  return localStorage.getItem(getProductDetailsKey(imageUrl)) || ''
}

export function saveProductDetails(imageUrl, description) {
  const key = getProductDetailsKey(imageUrl)
  const value = typeof description === 'string' ? description.trim() : ''

  if (value) {
    localStorage.setItem(key, value)
  } else {
    localStorage.removeItem(key)
  }
}
