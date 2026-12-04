# Pravin S — Developer Portfolio

Personal full-stack developer portfolio built with **React (Vite)**, **Tailwind CSS**, and a **Node.js + Express** backend.

- **GitHub:** [github.com/Pravin1821](https://github.com/Pravin1821)
- **LinkedIn:** [linkedin.com/in/pravin-sasikumar-176070297](https://www.linkedin.com/in/pravin-sasikumar-176070297/)
- **LeetCode:** [leetcode.com/u/Pravin_SK](https://leetcode.com/u/Pravin_SK/)

## Features

- **Full-Viewport Hero & Responsive Navigation**: Desktop `100svh` hero layout with an interactive code-card profile and mobile hamburger menu.
- **About & Highlights**: Responsive bio section with academic, open-source, and competitive programming highlights.
- **Technical Skills**: Animated skill marquee paired with categorized skill cards (Programming, Web Technologies, Databases, DevOps & Cloud, Tools & Platforms, Core CS, Testing & Practices, and Soft Skills).
- **Projects Showcase (`/projects`)**: Card-grid project showcase with custom preview banners, tech stack tags, repository links, and live/npm links.
- **Education & Achievements**: Interactive education cards with Lottie animation and certifications/open-source awards.
- **Contact Form API**: Express `/api/contact` endpoint supporting Gmail SMTP (Nodemailer) and/or Telegram Bot notifications.

## Tech Stack

- **Frontend:** React 19, Vite 6, React Router DOM 7, Tailwind CSS 4, Sass, Lottie React, React Fast Marquee, React Icons, React Toastify, Axios
- **Backend:** Node.js, Express 4, Nodemailer, CORS, Dotenv

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your Gmail App Password (and/or Telegram Bot credentials):
   ```env
   PORT=5000
   NODE_ENV=development
   VITE_API_URL=
   EMAIL_ADDRESS=your_email@gmail.com
   GMAIL_PASSKEY=your_16_char_app_password
   TELEGRAM_BOT_TOKEN=
   TELEGRAM_CHAT_ID=
   ```

3. **Run in development mode** (Vite on `http://localhost:3000` + Express API on `http://localhost:5000`):
   ```bash
   npm run dev
   ```

4. **Build for production & start server:**
   ```bash
   npm run build
   npm start
   ```

5. **Run linter:**
   ```bash
   npm run lint
   ```

## Deployment

- **Single-Server (Render / Railway / AWS EC2):** Build with `npm run build` and start with `npm start` (Express serves both `/api/*` and the built `dist/` frontend on `PORT`). Add your `.env` values in your hosting provider's environment settings.
- **Split Deployment (Vercel Frontend + Render Backend):** Deploy the Vite app (`npm run build`, output `dist`) with `VITE_API_URL` pointing to your Express backend URL.

## Attribution

The initial visual design and layout structure were adapted from the open-source [said7388/developer-portfolio](https://github.com/said7388/developer-portfolio) template, customized and re-architected for React (Vite) and Node.js + Express. *(Note: No upstream `LICENSE` file was present in the starting repository copy; check upstream licensing terms before redistributing template assets.)*
