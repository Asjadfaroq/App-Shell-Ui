# App Shell UI

A modern React application foundation featuring a persistent side navigation drawer, nested routing, and a responsive Material UI design.

## Features

*   **Persistent Layout**: Sidebar and Header remain consistent while content changes.
*   **Nested Routing**: Deep linking support (e.g., `/about/aboutme`).
*   **Material UI**: Polished, accessible, and responsive components.
*   **Vite**: Blazing fast development server and build tool.

## Tech Stack

*   React 18
*   React Router Dom v6
*   Material UI (MUI) v5
*   Vite

## Getting Started

### Prerequisites

*   Node.js (v18 or higher recommended)
*   npm

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/Asjadfaroq/App-Shell-Ui
    ```
2.  Navigate to the project directory:
    ```bash
    cd app-shell-ui
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```

### Running Locally

Start the development server:

```bash
npm run dev
```

Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`).

### Building for Production

To create a production build:

```bash
npm run build
```

The output will be in the `dist` folder.

## Project Structure

*   `src/components`: Reusable UI components (e.g., Sidenav).
*   `src/pages`: Page components corresponding to routes.
*   `src/App.jsx`: Main layout wrapper.
*   `src/main.jsx`: Entry point and route definitions.

## License

This project is open for modification and reuse.
