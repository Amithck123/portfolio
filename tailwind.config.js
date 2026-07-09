/** @type {import('tailwindcss').Config} */

export default {

content: [
"./index.html",
"./src/**/*.{js,jsx}",
],

theme: {

extend: {

colors:{

primary:"#2563EB",

secondary:"#7C3AED",

dark:"#0F172A",

},

fontFamily:{

heading:["Space Grotesk","sans-serif"],

body:["Inter","sans-serif"]

}

}

},

plugins:[],

}