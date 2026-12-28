# KhusNoor Makeup & Beauty Studio

Content `content/*.html` mein section-wise hai (prices: pricing.html, services: services.html). Photos `public/img/` mein, design `app/globals.css` mein.

## Cloudflare deploy
Workers & Pages > Create > Import GitHub repo. Build command: `npm run build`, deploy command: `npx wrangler deploy`.
Domain: project > Settings > Domains. Domain khusnoormakeup.in se alag ho to code mein search/replace karein.
