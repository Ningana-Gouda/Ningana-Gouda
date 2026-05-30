# 💻 Ningana Gouda F B — Developer Portfolio Website

Welcome to the repository of my personal developer portfolio website. This is a modern, responsive, and highly interactive portfolio designed to showcase my technical skills, experience, and full-stack projects. It is built as a Single Page Application (SPA) using React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

---

## 🌟 Key Features

- **Dynamic Theme Swapping**: Fully integrated light/dark mode configuration using Tailwind CSS classes, persisted via `localStorage`.
- **Advanced Smooth Animations**: Fluid transitions, hover triggers, and entrance animations powered by `framer-motion`.
- **Custom Interactive Cursor**: A modern, custom-designed cursor that adapts dynamically to links and interactive components.
- **Scroll-Spied Sticky Header**: The navigation header highlights the active section in real-time as the user scrolls, driven by the `IntersectionObserver` API.
- **Responsive Navigation**: Adaptable, mobile-optimized sidebar and menu controls.
- **Professional Loading Experience**: An elegant loading state overlay with custom-timed gradient spinners.
- **Fully Validated Contact Form**: Secure contact form setup with real-time field validation.

---

## 🛠️ Tech Stack & Development Toolkit

### **Frontend & Interface**
*   **Core**: React (v19) & TypeScript
*   **Bundler & Dev Server**: Vite (for near-instant HMR)
*   **Styling**: Tailwind CSS (with a custom HSL-tailored palette)
*   **Animation System**: Framer Motion
*   **Icons**: React Icons (`fa`, `si`, `tb`)

### **Backend & Database (Projects)**
*   **Logic**: Node.js & Express.js
*   **Storage**: MongoDB & MySQL

### **Tools & Workflows**
*   **Version Control**: Git & GitHub
*   **API Testing**: Postman
*   **IDE**: Visual Studio Code

---

## 📁 Repository Structure

```text
website/
├── public/                  # Static assets (images, logos, favicon)
├── src/
│   ├── assets/              # Inline images and SVGs
│   ├── components/          # Reusable UI Components
│   │   ├── CustomCursor.tsx # Custom cursor animation logic
│   │   ├── Navbar.tsx       # Theme toggle and navigation bar
│   │   ├── ScrollToTop.tsx  # Dynamic floating action scroll button
│   │   └── SectionWrapper.tsx# Wrapper styling for scroll animations
│   ├── sections/            # Portfolio page sections
│   │   ├── Hero.tsx         # Headline, typing animation, intro
│   │   ├── About.tsx        # Bio, core values, details
│   │   ├── Skills.tsx       # Grid of technical skills with animated progress bars
│   │   ├── Experience.tsx   # Professional history timeline
│   │   ├── Education.tsx    # Academic background timeline
│   │   ├── Projects.tsx     # Showcase cards for engineered projects
│   │   ├── Achievements.tsx # Notable achievements, certifications, awards
│   │   └── Contact.tsx      # Contact form with user validation
│   ├── App.tsx              # Main orchestrator, theme logic, observer config
│   ├── index.css            # Global CSS, Tailwind configurations, fonts
│   └── main.tsx             # DOM entry point
├── package.json             # Scripts & dependency definitions
├── vite.config.ts           # Bundler settings
└── tsconfig.json            # TypeScript compiler configuration
```

---

## 🚀 Getting Started

To run this project locally, make sure you have [Node.js](https://nodejs.org/) installed, and follow these steps:

### **1. Clone the Repository**
```bash
git clone https://github.com/Ningana-Gouda/Ningana-Gouda.git
cd website
```

### **2. Install Dependencies**
```bash
npm install
```

### **3. Run the Development Server**
Launch the local Vite server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### **4. Build for Production**
Compile and optimize the assets for deployment:
```bash
npm run build
```
The output files will be generated in the `dist/` directory.

---

## 💼 Featured Projects Documented

1.  **Freight Demand Forecasting System**
    *   *Description*: An AI-powered dashboard predicting logistics requirements and route optimizations.
    *   *Technologies*: React.js, Node.js, Express, MongoDB, Python, Chart.js.
2.  **E-commerce Storefront (Techify)**
    *   *Description*: A full-featured modern storefront incorporating persistent shopping cart states, advanced product filters, and payment gateway integration.
    *   *Technologies*: React.js, Redux Toolkit, Tailwind CSS, Node.js, MongoDB, Stripe.
3.  **Custom T-Shirt Printing Platform**
    *   *Description*: Interactive canvas-based customization tool supporting 3D shirt rotation views, custom text additions, paint drawing tools, and vector file uploads.
    *   *Technologies*: React.js, Three.js, Framer Motion, Tailwind CSS, MySQL, Express.
4.  **Developer Portfolio Website**
    *   *Description*: High-performance portfolio featuring theme swapping, custom hook typing effect, scroll-spied sticky header active highlights, and custom form validation.
    *   *Technologies*: React.js, TypeScript, Vite, Tailwind CSS, Framer Motion.

---

## ✉️ Connect with Me

*   **Email**: [ninganagoudafbharamagoudar@gmail.com](mailto:ninganagoudafbharamagoudar@gmail.com)
*   **LinkedIn**: [Ningana Gouda F B](https://www.linkedin.com/in/ninganagouda-f-bharamagoudar-67229325a/)
*   **GitHub**: [@Ningana-Gouda](https://github.com/Ningana-Gouda)
