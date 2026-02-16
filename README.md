# Front-End Take-Home Assignment

This project is a React application built with Vite, TypeScript, Redux Toolkit, and Ant Design. It implements a product management dashboard with two main workflows: managing products and sending products to recipients.

## Features

- **Page A: Product List**
  - View all products in a table with pagination.
  - Filter by status (Active/Inactive) and search by name/ID.
  - Add new products via a modal with form validation.
  - Delete products (mock action).
  
- **Page B: Send Product**
  - Browse products in a grid layout.
  - Filter by category, price, and vendor.
  - View item details and select options (Color, Size).
  - Send item to a recipient with address validation.

- **Tech Stack**
  - **Framework**: React + Vite
  - **Language**: TypeScript
  - **UI Library**: Ant Design (customized theme)
  - **State Management**: Redux Toolkit
  - **Routing**: React Router DOM
  - **Styling**: SCSS Modules + Ant Design Token System

## How to Run

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Start Development Server**
    ```bash
    npm run dev
    ```

3.  **Build for Production**
    ```bash
    npm run build
    ```

## Architectural Decisions

- **Redux Slice Pattern**: State is divided into `products`, `orders`, and `ui` slices for better separation of concerns.
- **Component Component**: Components are organized by feature (`products`, `orders`) and `common` for reusability. Modals are kept separate to keep page components clean.
- **Ant Design Customization**: ConfigProvider is used to inject the primary brand color (#722ed1) and rounded corners globally.
- **Mock Data**: Helper functions and initial state in Redux simulate a backend.

## Known Limitations

- **Persistence**: Data is stored in Redux state and will be lost on page refresh (as per requirements).
- **Image Uploads**: File upload in "Add Product" is mocked.
- **Responsive Design**: While Ant Design is responsive, some custom layouts in the modals are optimized for desktop viewing.

## Future Improvements

- **Persistent Storage**:  local storage integration.
- **Real Backend**: Connect to a REST or GraphQL API.
- **Accessibility**: Conduct a full a11y audit.
