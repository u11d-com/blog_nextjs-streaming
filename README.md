# Next.js Streaming Demo

This project demonstrates advanced rendering techniques in Next.js, including Server-Side Rendering (SSR), Client-Side Rendering (CSR), and React Server Components with streaming. It is designed as an educational resource to showcase how modern web applications can leverage streaming and partial hydration for improved performance and user experience.

## Features

- **Streaming Server Components:** See how React Server Components enable streaming UI updates for faster perceived load times.
- **SSR & CSR Examples:** Compare traditional SSR and CSR approaches with streaming.
- **Interactive Analytics:** Track and visualize page rendering events in real time.
- **Modern Next.js Setup:** Built with the latest Next.js features, TypeScript, and best practices.

## Getting Started

1. Install dependencies:
   ```bash
   npm ci install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

- `app/` — Main application code, including subpages for SSR, CSR, and streaming demos.
- `app/(subpages)/analytics/` — Analytics provider and event tracking components.
- `app/(subpages)/components/` — Shared UI components for jokes and loading states.
- `app/utils/` — Utility functions for data fetching.

## Purpose

This repository is intended for developers interested in learning about the latest rendering paradigms in Next.js and React. Explore the code and experiment with different rendering strategies to understand their impact on performance and user experience.
