# KhusNoor Makeup & Beauty Studio

## Setup
1. Supabase > SQL Editor me `supabase.sql` run karein.
2. Code GitHub par push karein.
3. Cloudflare > Workers & Pages > Import repo. Worker name: khusnoor-makeup
   - Build command: `npx opennextjs-cloudflare build`
   - Deploy command: `npx opennextjs-cloudflare deploy`
4. Worker > Settings > Variables and Secrets: NEXT_PUBLIC_SITE_URL, SUPABASE_URL, SUPABASE_SERVICE_KEY, CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET, GEMINI_API_KEY, GEMINI_MODEL, ADMIN_PASSWORD, ADMIN_SECRET
5. NEXT_PUBLIC_SITE_URL ko Build variables me bhi daalein.

Admin panel: /admin
Prices badalne ke baad chatbot ke liye `lib/facts.js` aur `public/site.js` bhi update karein.
