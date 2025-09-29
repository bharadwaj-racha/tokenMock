# tokenMock
Token Dashboard
Overview

This project displays a dynamic token dashboard built with React, Redux, and React Query. It shows token information like price, 24h change, liquidity, and category in a responsive table with search and filtering capabilities.

Features

Fetches token data (mocked) using React Query.

Stores tokens and errors in Redux for global state management.

Search tokens by symbol or name.

Displays tokens in a responsive table with striped rows and hover effects.

Color-coded 24h change (green for positive, red for negative).

Category badges for each token.

Handles loading, empty results, and error states.

Installation

Clone the repository:

git clone <repository-url>


Install dependencies:

npm install


Start the development server:

npm run dev

Usage

Open the app in the browser at http://localhost:3000.

Use the search input to filter tokens by symbol or name.

Scroll through the table to view token details.

Technologies

React (with Hooks)

Redux Toolkit

React Query

Tailwind CSS (for styling)

TypeScript

Notes

The data is currently mocked; you can replace fetchTokensMock with an API call.

The table is responsive and supports mobile and desktop views.