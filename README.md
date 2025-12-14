# Astronaut Dream App

A React application built with TypeScript about the childhood dream of becoming an astronaut.

## Features

- **Four Pages**: Home, Requirements, Missions, and About
- **Routing**: Navigation between pages using React Router
- **Interactive Data Table**: Add and remove space mission records
- **Bootstrap 5 Styling**: Modern, responsive design
- **TypeScript**: Full type safety throughout the application

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
  components/
    Navbar.tsx      # Navigation component
    Footer.tsx      # Footer component
    MissionTable.tsx # Mission data table with add/remove
  pages/
    HomePage.tsx           # Landing page
    RequirementsPage.tsx   # Astronaut requirements info
    MissionsPage.tsx       # Missions page with table
    AboutPage.tsx          # Personal story page
  App.tsx           # Main app with routing
  index.tsx         # Entry point
```

## Technologies Used

- React 18
- TypeScript
- React Router DOM
- Bootstrap 5

