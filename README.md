# REST Countries API with Color Theme Switcher

https://baig-ariba.github.io/CountryREST/

A responsive web application that fetches live country data from the REST Countries API, allowing users to explore global demographics, search and filter nations, and toggle seamlessly between light and dark themes.

## Features
• Live Country Data: Fetches and displays key details including flags, population, region, capital, native names, currencies, and languages.
• Search & Region Filtering: Search for specific countries by name or filter the list by continent/region.
• Detailed Country Views: Click any country card to view in-depth information along with interactive links to bordering countries.
• Light & Dark Mode Switcher: Toggle between light and dark color schemes with preferences saved to local storage.
• Responsive Design: Adapts cleanly across mobile, tablet, and desktop screen sizes.

## Built With
• Frontend: HTML5, CSS3, JavaScript (or update with your framework, e.g., React, Vue, Tailwind CSS)
• Data Source: REST Countries API
• State Persistence: Browser Local Storage (for theme preferences)

## Getting Started

### Prerequisites

• Node.js and npm installed (if using a build tool or framework)
• A modern web browser

### Installation

1. Clone the repository:bash
git clone https://github.com
2. Navigate to the project folder:bash
cd rest-countries-theme-switcher
3. Install dependencies (skip this step if using vanilla HTML/CSS/JS):bash
npm install

### Running the Project

#### • With a framework / bundler:bash
npm run dev

#### • With Vanilla HTML/CSS/JS:
Open index.html directly in your browser or run it using a local development server like VS Code Live Server.

### Project Structure

ASCII
├── public/              # Static assets and icons
├── src/
│   ├── components/      # Country cards, search bar, filter dropdown, theme toggle
│   ├── styles/          # Light and dark theme variables and responsive layouts
│   └── App.js           # Main application logic and API fetching
└── README.md

### Acknowledgments

• Inspired by the Frontend Mentor "REST Countries API with color theme switcher" challenge.
• Country data provided by the REST Countries API.

### License

This project is open source and available under the MIT License.