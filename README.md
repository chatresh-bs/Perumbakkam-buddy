# Perumbakkam Buddy — Version 1.0

A small, mobile-friendly React web app for a Class VII community project.

## Features
- Locality directory with categories and search
- Starter entries for healthcare, education, transport, parks/nature and daily needs
- OpenStreetMap search links for each listing
- Basic rule-based Q&A assistant (no AI API key required)
- About page explaining the chatbot flow
- Responsive layout for phones, tablets and laptops

## Run locally
1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL shown by Vite.

## Deploy free using Cloudflare Pages
1. Create a GitHub repository and upload the contents of this folder.
2. In Cloudflare, open Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository.
4. Framework preset: **Vite**.
5. Build command: `npm run build`
6. Build output directory: `dist`
7. Deploy. Cloudflare will provide a `*.pages.dev` URL.

Alternative: Vercel can import the same GitHub repository. Use `npm run build` and `dist`.

## Updating the directory
Edit `public/places.json`. Each entry has:
- `name`, `category`, `area`, `description`
- optional `phone`
- `source`, `sourceUrl`
- `verified` status

Keep source and verification notes. Do not publish personal phone numbers or private information.

## Important data note
The entries are an initial research starter set assembled from public locality directories and map/business listings. They are **not guaranteed current or independently verified**. Before presenting or relying on the app, confirm each address, phone number, operating hours, school campus, bus route and public access directly with the relevant institution or official source. Remove or correct any entry that cannot be confirmed.

## Privacy and safety
- This prototype does not collect or transmit user information.
- Do not add student names, phone numbers, home addresses or other personal details.
- The chatbot uses predefined keyword matching; it is not a generative AI model.
- For emergencies in India, call 112. The app is not an emergency service.

## Sources used for initial research
- https://www.chennaiproperties.com/location-overview/perumbakkam
- https://www.nobroker.in/locality-iq/perumbakkam-chennai-liqlt
- https://www.squareyards.com/perumbakkam-in-chennai-overview-1058
- https://www.google.com/maps/search/?api=1&query=C-DOT+Hospital+Perumbakkam+Chennai

Source pages are leads for research, not guarantees of current information.
