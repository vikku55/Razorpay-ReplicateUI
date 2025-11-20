# Razorpay Style Landing Page – Frontend Project

A modern, fully responsive Razorpay-style landing page built using **HTML**, **Tailwind CSS**, and **JavaScript**.  
This project is designed to evaluate frontend development skills including UI replication, responsiveness, animations, layout understanding, and Tailwind implementation.

---

## 🚀 Project Overview

This project recreates the clean and modern UI approach used by **Razorpay’s official homepage**.  
All major sections—including **Navbar**, **Hero**, **Feature Blocks**, **Business Banking**, **Accept Payments**, **Testimonials**, and **Footer**—have been structured following Razorpay’s layout logic.

The entire page is fully responsive and optimized for mobile, tablet, and desktop screens.

---

## 📌 Tech Stack Used

- **HTML5**
- **Tailwind CSS (Local Build)**
- **JavaScript (for navigation, interactions & animations)**

---

## 📁 Folder Structure

project/
│── index.html
│── README.md
│── package.json
│── postcss.config.js
│── tailwind.config.js
│
├── src/
│   ├── input.css
│   ├── output.css
│   └── script.js
│
├── images/
│   ├── hero-illustration.jpg
│   ├── hero-shape.svg
│   ├── payment-suite.png
│   ├── container-img1.webp
│   ├── container-img2.webp
│   ├── container-img3.webp
│   └── ...more images





| Technology               | Purpose                         |
| ------------------------ | ------------------------------- |
| **HTML**                 | Layout & Structure              |
| **Tailwind CSS**         | Styling & Utility Classes       |
| **GSAP + ScrollTrigger** | All Scroll Animations           |
| **Feather Icons**        | Clean SVG Icons                 |
| **Vanilla JavaScript**   | Page Scroll Slider + Animations |
| **AOS (optional)**       | Extra reveal animations         |


## install tailwind
npm init -y
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init


## tailwind.config.js Setup
content: ["./*.html", "./src/**/*.js"]

## input.css

@tailwind base;
@tailwind components;
@tailwind utilities;

## Build tailwind 

npx tailwindcss -i ./src/input.css -o ./src/output.css --watch
