# Tours Search App

[Live Demo](https://tours-search-app.vercel.app/)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tours-search-app
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```
## Features

### Search Flow

1. User selects a destination (country, city, or hotel)
2. Form validates the selection
3. App initiates search with `startSearchPrices(countryId)`
4. Server returns a token and wait time
5. App polls `getSearchPrices(token)` after waiting
6. If results ready → display tours with hotel details
7. If not ready (425 error) → wait and retry
8. If error → retry up to 2 times

### Caching

- **Hotels** - cached by country ID in Redux store
- **Tours** - cached by country ID to avoid re-searching


