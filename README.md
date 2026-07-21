# Multi-Step React Hook Form with Zod 📝⚡

A robust React application built with [Vite](https://vitejs.dev/) that demonstrates how to build a complex, multi-step registration wizard. This project leverages the power of **React Hook Form** for state management and **Zod** for strict, schema-based validation.

## 🌟 Overview

Handling large forms can be overwhelming for users and difficult for developers to manage. This repository solves that by breaking a large registration form down into manageable steps (e.g., Account Details vs. Address Details). It showcases how to validate only the fields relevant to the current step before allowing the user to proceed.

## ✨ Key Features

*   **🧙‍♂️ Multi-Step Wizard Logic (`RegistrationWizard.jsx`):** 
    *   Smoothly transitions between different form sections (handling "Next" and "Previous" steps).
*   **🎯 Dynamic Zod Validation:** 
    *   Uses `zodResolver` to swap validation schemas dynamically based on the active step.
*   **✅ Step-by-Step Trigger Validation:** 
    *   Utilizes React Hook Form's `trigger()` function to force validation on specific fields (like `username`, `email`, `password` for step 1, and `street`, `city`, `zipCode` for step 2) before advancing the form state.
*   **👆 Touched Mode Validation:** 
    *   Form fields are validated instantly as the user interacts with them (`mode: "onTouched"`), providing immediate UI feedback.

## 📂 Project Structure

```text
Multi_Step_React_hook_form/
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   ├── pages/
│   │   └── RegistrationWizard.jsx
│   ├── routes/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js