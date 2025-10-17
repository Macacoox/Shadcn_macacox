import { extend } from "@react-three/fiber";

/** @type {import('tailwindcss').Config}; */

export default{
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx"],
    them: {extend: {},},
    plugins: [require("tailwindcss-animate")]
}