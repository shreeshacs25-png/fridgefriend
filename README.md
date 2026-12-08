# Fridge Friend

Fridge Friend helps households reduce food waste by tracking groceries, surfacing items to use soon, and suggesting recipes from ingredients on hand.

## Run locally
1. Install Node.js 18.17 or newer.
2. Run `npm install`.
3. Run `npm run dev` and visit http://localhost:3000.

## Features and stack
- Responsive Next.js App Router application built with React, TypeScript, and Tailwind CSS.
- React Context shares pantry state across dashboard sections; items persist in browser local storage.
- Add, search, filter, and remove pantry items.
- Free recipe suggestions use pantry-aware rules and prioritize ingredients marked expiring soon. No API key or paid AI service is required.
- Loading, validation, empty, and API error states.

Deploy to Vercel or another compatible Next.js host. No environment variables are required.
