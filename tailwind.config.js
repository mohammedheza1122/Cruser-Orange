/** @type {import('tailwindcss').Config} */
module.exports = {
  // **التعديل هنا**: اجعل Tailwind يبحث عن الملفات في المجلد الرئيسي
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}", // هذا يغطي App.jsx, Home.jsx, etc.
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
