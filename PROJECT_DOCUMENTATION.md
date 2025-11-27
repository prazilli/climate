# Climate Change Trend Analysis Project Documentation

## 1. Project Overview
This project is a comprehensive, interactive web dashboard designed to visualize and analyze critical climate change indicators. It provides researchers, students, and the general public with an intuitive interface to explore global temperature anomalies, atmospheric CO2 concentrations, sea-level rise, and ocean acidification trends.

The application serves as a powerful tool for understanding the magnitude and velocity of climate change through data-driven storytelling, leveraging modern web technologies for a seamless user experience.

## 2. Key Features

### 2.1 Global Temperature Analysis
- **Historical Tracking:** Visualizes land-ocean temperature index anomalies from 1880 to the present.
- **Trend Smoothing:** Applies Lowess smoothing algorithms to filter out annual noise and highlight long-term warming trends.
- **Future Projections:** Includes a linear regression model that projects temperature anomalies up to the year 2054 based on historical data patterns.
- **Key Statistics:** Automatically calculates and displays the warmest year on record and the rate of temperature change per decade.

### 2.2 Atmospheric CO2 Monitoring
- **The Keeling Curve:** Displays the iconic curve of atmospheric CO2 concentrations measured at the Mauna Loa Observatory.
- **Correlation Analysis:** Features an interactive scatter plot that correlates CO2 concentrations directly with global temperature anomalies, visually demonstrating the greenhouse effect.

### 2.3 Oceanographic Indicators
- **Sea Level Rise:** Tracks Global Mean Sea Level (GMSL) variations derived from satellite altimetry, highlighting the accelerating rate of rise.
- **Ocean Acidification (pH):** Monitors the decline in ocean pH levels, explaining the chemical impact of carbon absorption on marine ecosystems (calcification risks).

### 2.4 Weather Forecast Module
- **Real-Time Data:** Integrates with the OpenWeatherMap API to fetch live weather conditions for any city worldwide.
- **5-Day Forecast:** Provides a predictive outlook for temperature and weather conditions.
- **Climate Context:** Allows users to compare local, real-time weather events against the broader context of global climate trends.

### 2.5 Interactive Dashboard
- **Dynamic Data Visualization:** Uses responsive charts (Line, Area, Bar, Scatter) that support zooming, hovering, and tooltips for granular data inspection.
- **Downloadable Reports:** Users can generate and download a CSV summary of key climate metrics directly from the dashboard for offline analysis.
- **Scientific Design System:** Built with a "Deep Ocean" dark mode aesthetic, utilizing data-safe color palettes (Viridis/Magma inspired) to ensure accessibility and professional presentation.

## 3. Technical Architecture

### 3.1 Frontend Framework
- **React (v18+):** The core library for building the component-based user interface.
- **Vite:** A modern build tool that ensures fast development servers and optimized production builds.
- **TypeScript:** Provides type safety across the application, ensuring robust data handling and fewer runtime errors.

### 3.2 Data Visualization & Animation
- **Recharts:** A composable charting library built on React components, used for all data visualizations.
- **Framer Motion:** A production-ready motion library that powers the smooth entrance animations, transitions, and interactive hover states throughout the app.

### 3.3 Styling & UI
- **Tailwind CSS:** A utility-first CSS framework used for rapid, responsive styling.
- **Shadcn/UI:** A collection of re-usable components (Cards, Inputs, Buttons) built with Radix UI and Tailwind, ensuring consistent design patterns.
- **Lucide React:** A consistent icon set used for navigation and UI elements.

### 3.4 Data Management
- **Mock Data Engine:** The application currently runs on a sophisticated mock data layer (`mockData.ts`) that simulates real-world CSV datasets (GISTEMP, NOAA, etc.) to ensure immediate functionality without backend dependencies.
- **Analysis Logic:** Utility functions (`analysis.ts`) perform client-side calculations, such as linear regression for trend projections.

## 4. User Guide

1.  **Navigation:** Use the sidebar to switch between different analysis modules (Temperature, CO2, Sea Level, pH, Weather).
2.  **Interacting with Charts:** Hover over any data point on a chart to see exact values and years.
3.  **Future Projections:** On the Temperature page, toggle the "Show 30-Year Projection" switch to visualize potential future scenarios.
4.  **Weather Check:** Navigate to the "Weather Forecast" tab, enter a city name (e.g., "London"), and click "Get Forecast" to see live local data.
5.  **Exporting Data:** Click the "Download Report" button on the main Dashboard to save a summary of the current climate metrics to your device.

## 5. Future Roadmap
-   **Backend Integration:** Connect to a Python/Flask backend to process raw CSV files dynamically.
-   **Advanced Forecasting:** Implement ARIMA or Prophet models for more complex climate predictions.
-   **Geospatial Mapping:** Add interactive 3D globe visualizations for regional climate anomalies.
