# Grihashringaar — React frontend

Plain Vite + React app, with a tiny Node/Express server for production.

```sh
npm install
npm run dev        # development with hot reload → http://localhost:3000
npm run build      # build to dist/
npm start          # serve dist/ with Node → http://localhost:3000 (PORT env to change)
```

- Page sections: `src/components/home/`
- Prints catalogue: `src/data/prints.ts`
- WhatsApp number: `src/constants/brand.ts`
- Styles: `src/index.css` (plus Tailwind for the dialog)
