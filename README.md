# 🌍 REST Countries Explorer

A responsive web application that allows users to browse, search, and filter countries around the world, complete with a light/dark mode theme switcher.

🔗 **[Live Demo](#)** *(Replace `#` with your deployed site URL)*

---

## ✨ Features

* **View All Countries:** Fetches and displays country data (flag, population, region, and capital) from an external API.
* **Search Functionality:** Search for any country in real time using the search bar.
* **Filter by Region:** Narrow down the country list by continent/region via the filter dropdown.
* **Country Details:** Click on a country card to view more in-depth information *(update or remove if single-page only)*.
* **Light & Dark Mode:** Seamless theme toggling persisted across user sessions.
* **Responsive Design:** Optimized layouts for mobile, tablet, and desktop screens.

---

## 🛠️ Built With

* **React** (`App.js` & modular components)
* **CSS3** (Custom properties/variables for theming, Flexbox/Grid for responsive layouts)
* **[REST Countries API](https://restcountries.com)** *(Update if using a different API or local JSON)*

---

## 📂 Project Structure

```text
├── public/                 # Static assets and icons
├── src/
│   ├── components/         # Country cards, search bar, filter dropdown, theme toggle
│   ├── styles/             # Light and dark theme variables and responsive layouts
│   └── App.js              # Main application logic and API fetching
└── README.md               # Project documentation
```

---

## 🚀 Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites

* [Node.js](https://nodejs.org) (v16 or higher recommended)
* npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   ```

2. **Navigate to the project directory:**
   ```bash
   cd your-repo-name
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

---

## 📸 Screenshots

| Light Mode | Dark Mode |
| :---: | :---: |
| ![Light Mode Preview](./public/screenshot-light.png) | ![Dark Mode Preview](./public/screenshot-dark.png) |

*(Tip: Add screenshots to your `public/` folder and update the file names above)*

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).