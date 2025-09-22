const config = {
  plugins: { // <--- 1. 從中括號 [] 變成大括號 {}
    '@tailwindcss/postcss': { // <--- 2. 插件名稱變成 key，後面加上冒號和一個物件
      // ↓↓↓ 我們所有的 Tailwind 設定都寫在這個物件裡 ↓↓↓
      theme: {
        extend: {
          fontFamily: {
            sans: ['var(--font-inter)', 'var(--font-noto-sans-tc)', 'sans-serif'],
          },
        },
      },
    }
  },
};

export default config;