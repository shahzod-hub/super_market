<template>
  <div class="google-auth">
    <div class="divider" aria-hidden="true"><span>yoki</span></div>
    <a class="google-button" href="/oauth2/authorization/google">
      <svg class="google-icon" viewBox="0 0 48 48" aria-hidden="true">
        <path fill="#4285F4" d="M43.611 20.083H42V20H24v8h11.303c-1.655 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917Z" />
        <path fill="#34A853" d="M6.306 14.691 13.29 19.81C15.143 15.438 19.212 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691Z" />
        <path fill="#FBBC05" d="M24 44c5.166 0 9.86-1.91 13.49-5.04l-6.58-5.57c-1.78 1.2-4.06 1.91-6.91 1.91-5.32 0-9.83-3.59-11.44-8.43l-6.71 5.18C9.22 39.35 16.06 44 24 44Z" />
        <path fill="#EA4335" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.232-2.11 4.133-3.79 5.47l6.58 5.57C41.73 39.49 44 32.24 44 24c0-1.341-.138-2.65-.389-3.917Z" />
      </svg>
      <span>Google bilan davom etish</span>
    </a>
  </div>
</template>

<style scoped>
.google-auth {
  margin-bottom: 24px;
}

.divider {
  display: flex;
  align-items: center;
  gap: 13px;
  margin: 0 0 16px;
  color: #918c85;
  font-size: 12px;
}

.divider::before,
.divider::after {
  height: 1px;
  flex: 1;
  background: #e9e5df;
  content: '';
}

.google-button {
  display: flex;
  width: 100%;
  min-height: 49px;
  align-items: center;
  justify-content: center;
  gap: 11px;
  border: 1px solid #ddd8d0;
  border-radius: 11px;
  background: #fff;
  color: #292724;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  transition: border-color .2s, background .2s, transform .2s;
}

.google-button:hover {
  transform: translateY(-1px);
  border-color: #c9c2b8;
  background: #faf9f7;
}

.google-button:focus-visible {
  outline: 3px solid rgba(255, 98, 53, .3);
  outline-offset: 2px;
}

.google-icon {
  width: 19px;
  height: 19px;
}
</style>
