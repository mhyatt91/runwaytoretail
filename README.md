# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

Final Project Submission 1 - Runway to Retail

# Runway to Retail

Runway to retail is a website exclusively for the use of store/fashion buyers and designers. The goal of this app is to create a place where designers can connect with fashion buyers and show off their prototypes with hopes to land their products in stores. Buyers get to exclusively see designers most up to date prototypes for options.

# Git Hub Link

https://github.com/mhyatt91/runwaytoretail

## Technologies

- [React](https://react.dev/) for the user interface
- [Vite](https://vitejs.dev/) for the dev server and build tool
- JavaScript (ES6+), HTML5, CSS3
- SUPABASE for API IMAGE STORAGE
- Deployed with GitHub Pages

## How We Built It

1. **Project setup:** Created the app with Vite's React template:
   ```bash
   npm create vite@latest runwaytoretail -- --template react
   ```
2. **Components:** Split the UI into reusable React components in `src/` (e.g. [Header, ProductList, ProductCard]).
3. **Connecting to the API:** The app requests data from [API NAME] using `fetch` inside a `useEffect` hook, then stores the response in state with `useState`:
   ```js
   useEffect(() => {
     fetch("[API URL]")
       .then((res) => res.json())
       .then((data) => setItems(data))
       .catch((err) => console.error(err));
   }, []);
   ```
4. **Displaying data:** The state is mapped into components so the page updates when the data arrives. [Mention loading and error states if you added them.]
5. **Styling:** [Describe: CSS files, responsive layout, etc.]

## API Information

- **API used:** [https://supabase.com/dashboard/project/nmxdoxlktwclzimvfuqg/storage/files]

## How to Download

```bash
git clone https://github.com/mhyatt91/runwaytoretail.git
cd runwaytoretail
npm install
```

## How to Start

```bash
npm run dev
```

Open the local address shown in the terminal (usually http://localhost:5173).

## How to Deploy

1. Make sure everything is pushed to the `main` branch on GitHub.
2. Create an account at [netlify.com](https://www.netlify.com) and choose **Add new site → Import an existing project → GitHub**.
3. Select the `runwaytoretail` repository.
4. Use these settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. If the app uses an API key, add it under **Site configuration → Environment variables** (e.g. `VITE_API_KEY`).
6. Click **Deploy**. Netlify gives you a live URL, which is linked at the top of this README.

Every push to `main` redeploys the site automatically.

## Author

Missy Hyatt ([@mhyatt91](https://github.com/mhyatt91))
