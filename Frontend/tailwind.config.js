/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./lib/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { primary: "#0B84C6", accent: "#F4A21C", cream: "#F6FBFF" },
      fontFamily: { heading: ["Merriweather","serif"], body: ["Poppins","sans-serif"] },
      boxShadow: { card: "0 12px 36px rgba(0,0,0,0.08)" },
      backgroundImage: { 'hero-temple': "url('https://images.unsplash.com/photo-1504805572947-34fad45aed93?auto=format&fit=crop&w=1600&q=80')" }
    },
  },
  plugins: [],
}
