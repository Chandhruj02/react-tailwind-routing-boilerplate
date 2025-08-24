Nice, Bro — I’ll prepare a clean **README.md** for your `react-tailwind-routing` boilerplate based on that `package.json`.

---

### `README.md`

````markdown
# React + TailwindCSS + Routing Boilerplate

A simple React 19 boilerplate project configured with **Vite**, **TailwindCSS v4**, and **React Router v7**.  
This setup is designed to help you quickly start building modern React apps with routing, styling, and a clean project structure.

---

## Features

- **Vite** for fast development & builds  
- **TailwindCSS v4** with custom theme support  
- **React Router v7** with error handling and 404 page  
 

---

## Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/your-username/react-tailwind-routing.git
cd react-tailwind-routing
````

### 2. Install dependencies

```bash
npm install
```

### 3. Run the dev server

```bash
npm run dev
```

Your app should now be running at [http://localhost:5173](http://localhost:5173).

---

## Project Structure

```
src/
  components/
    Spinner.jsx       # Loader component
  pages/
    LandingPage.jsx   # Hero landing section
    ErrorPage.jsx     # 404 page
  routes/
    MainRoutes.jsx    # Central routing setup
  index.css           # TailwindCSS styles
  main.jsx            # App entry point
```

---

## Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the Vite development server |
| `npm run build`   | Build the project for production  |
| `npm run lint`    | Run ESLint checks                 |
| `npm run preview` | Preview the production build      |

---

## Routing

The app uses **React Router v7** with a simple config in `MainRoutes.jsx`:

* `/` → `LandingPage`
* `*` → `ErrorPage (404)`

---

## Styling

TailwindCSS v4 is included with **Poppins** font from Google Fonts:

```css
/* index.css */
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
@import "tailwindcss";

@theme {
  --font-poppins: 'Poppins', sans-serif;
}
```

Use it with Tailwind utility:

```jsx
<div className="font-poppins">Hello World</div>
```

---

## Deployment

You can deploy easily with:

* **Vercel**

Run:

```bash
npm run build
```

and deploy the `dist/` folder.

---

