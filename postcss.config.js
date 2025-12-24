// postcss.config.js
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {}, // ✅ Antes era 'tailwindcss'
    autoprefixer: {},
  },
};