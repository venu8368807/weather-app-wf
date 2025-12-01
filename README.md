# Weather App

A modern, responsive weather application built with React, TypeScript, and Vite. This application allows users to search for weather conditions in cities around the world, providing real-time data on temperature, humidity, wind speed, and more.

## Features

-   **City Search**: Easily search for weather conditions in any city.
-   **Real-time Weather Data**: Fetches up-to-date weather information including temperature, weather description, humidity, and wind speed.
-   **Unit Conversion**: Toggle between Metric (Celsius, km/h) and Imperial (Fahrenheit, mph) units.
-   **Responsive Design**: Optimized for both desktop and mobile devices.
-   **Error Handling**: Graceful error messages for failed API requests or connection issues.
-   **Default Location**: Automatically loads weather for Berlin, Germany on startup.

## Tech Stack

-   **Framework**: [React 19](https://react.dev/)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **UI Components**: [Headless UI](https://headlessui.com/)

## Getting Started

Follow these steps to get the project running on your local machine.

### Prerequisites

-   Node.js (v18 or higher recommended)
-   npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd weather-app-code
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

### Running the Application

Start the development server:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal).

### Building for Production

To build the application for production:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

The project follows a modular structure:

-   `src/modules`: Contains the main feature modules (Dashboard, Navigation, Search, ErrorDisplay).
-   `src/components`: Reusable UI components.
-   `src/lib`: Utility functions and custom hooks (e.g., `useWeatherApi`).
-   `src/assets`: Static assets like images and icons.

## Scripts

-   `npm run dev`: Starts the development server.
-   `npm run build`: Compiles the TypeScript code and builds the app for production.
-   `npm run lint`: Runs ESLint to check for code quality issues.
-   `npm run preview`: Previews the built application.
