/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        buttonBackgroundBlue: '#F4FAFF',
        buttonTextBlue:'#265ABC',
        buttonBorderBlue:'#7CA2E8',
        statusGreen:'#13A04E',
        statusYellow:'#E99A00',
        statusRed:'#E80202',
        bgstatusGreen:'#E7FBEF',
        bgstatusYellow:'#FFF5DC',
        bgstatusRed:'#FFECEC',
        textSecondary:'#6272B4',
        buttonPrimary:'#3C6CCA',
        textOnPrimaryWhite:'#FFFFFF',
        appbackground:'#F0F2F6',
        textOnSecondary:'#4E5C80',
        iconColor:'#4E5C80',
        sibebarBg:'#141D41',
        onDisabled:'#D2D6EE',
        collapseBlue:'#E8F0FF',
      }
    },
  },
  plugins: [],
}