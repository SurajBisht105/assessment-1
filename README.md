# Property Listing Dashboard


## 🚀 Features

- **Property Listings**: View properties in a responsive card-based grid layout
- **Search & Filter**: 
  - Filter properties by type (Plot, Shed, Store)
  - Search properties by name or location in real-time
- **Add Properties**: Create new property listings through a modal form
- **Property Details**: View detailed information about each property in a modal
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Type Safety**: Built with TypeScript for better code reliability
- **Modern UI**: Clean and modern interface using Tailwind CSS

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16.0.0 or higher)
- **npm** (v7.0.0 or higher) 

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.2.0
- **Language**: TypeScript 5.2.2
- **Build Tool**: Vite 5.1.4
- **Styling**: Tailwind CSS 3.4.1
- **HTTP Client**: Axios 1.6.7
- **Mock API**: JSON Server 0.17.4
- **Linting**: ESLint with TypeScript support

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd property-listing-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up the mock server data**
   
   The project includes a `server/db.json` file with sample property data. This file is already configured and ready to use.

## 🚀 Running the Application

You need to run two servers: the mock API server and the development server.

### Option 1: Using JSON Server (Recommended)

1. **Start the JSON Server** (Terminal 1):
   ```bash
   npm run server
   ```
   This will start the mock API server at `http://localhost:3001`

2. **Start the development server** (Terminal 2):
   ```bash
   npm run dev
   ```
   This will start the Vite development server at `http://localhost:5173`

3. **Open your browser** and navigate to `http://localhost:5173`

### Option 2: Using localStorage (No server needed)

If you prefer not to use JSON Server, the application includes a localStorage implementation. Simply update `src/services/api.ts` with the localStorage version provided in the codebase and run:

```bash
npm run dev
```

## 📁 Project Structure

```
property-listing-app/
├── public/                  # Static assets
│   └── vite.svg
├── server/                  # Mock server data
│   └── db.json             # JSON Server database
├── src/                    # Source code
│   ├── components/         # React components
│   │   ├── AddPropertyForm.tsx      # Form for adding new properties
│   │   ├── FilterBar.tsx            # Search and filter controls
│   │   ├── Layout.tsx               # Main layout wrapper
│   │   ├── PropertyCard.tsx         # Individual property card
│   │   ├── PropertyDetailsModal.tsx # Modal for property details
│   │   └── PropertyList.tsx         # Grid of property cards
│   ├── services/           # API services
│   │   └── api.ts          # API calls and data fetching
│   ├── types/              # TypeScript type definitions
│   │   └── property.ts     # Property interface and types
│   ├── App.tsx             # Main application component
│   ├── index.css           # Global styles and Tailwind imports
│   └── main.tsx            # Application entry point
├── .eslintrc.cjs           # ESLint configuration
├── .gitignore              # Git ignore file
├── index.html              # HTML entry point
├── package.json            # Project dependencies and scripts
├── postcss.config.js       # PostCSS configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
├── tsconfig.node.json      # TypeScript config for Node
└── vite.config.ts          # Vite configuration
```

## 🔧 Available Scripts

- `npm run dev` - Start the development server

- `npm run server` - Start JSON Server

## 🌐 API Endpoints

The application uses the following REST API endpoints:

- `GET /properties` - Fetch all properties
- `POST /properties` - Create a new property


## 🎨 UI Components

### 1. **Property Card**
- Displays property type, name, location, and price
- Shows a brief description
- "View" button to see full details

### 2. **Filter Bar**
- Dropdown to filter by property type
- Search input for name/location search
- Real-time filtering

### 3. **Add Property Form**
- Modal form with validation
- Fields: Name, Type, Price, Location, Description
- Automatic list refresh after submission

### 4. **Property Details Modal**
- Full property information
- Property image
- Detailed description
- Location coordinates (ready for map integration)


## 🧪 Development Tips

1. **Hot Module Replacement**: The development server supports HMR for instant updates
2. **TypeScript**: All components use TypeScript for type safety
3. **Tailwind IntelliSense**: Install the Tailwind CSS IntelliSense VS Code extension for better development experience
4. **React Developer Tools**: Use React DevTools browser extension for debugging


### JSON Server Not Found
If you get "json-server: command not found":
```bash
npm install --save-dev json-server
```


