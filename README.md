# Google Flights Application ✈️

Flights booking app built with Vite, React and TypeScript.

## Run project in development mode

### ⚙️ Steps to run the project:

1. Clone the project
```
git clone [repository link]
```

2. Run these commands:
```bash
npm install
npm run dev
```

3. Create a `.env` file in the root of the project and paste there the content of `.env.template` file.

4. To run tests, run this command:
```bash
npm run test
```

### ✨ Voilà! You are ready to use the app! ✨

## Architecture

This app is built with a _Modular + Feature-Based_ architecture, each module (explore, flights, hotel, etc.) encapsulates its own logic, interfaces, services, schemas, and tests, ensuring:

- Scalability: easy to add new features
- Maintainability: self-contained, understandable folders
- Testability: business logic is independently testable

### 📦 Tech Stack

- Vite
- React
- TypeScript
- Material UI (MUI)
- React-Hook-Forms
- Zod
- TanSack React Query
- Vitest + Testing Library

### 📂 Folder Structure

```plaintext
src/
├── mocks/                # Backend mocked data
├── modules/              # Feature-based domain logic
│   └── flights/          # Flights module
│       ├── __tests__/        # Unit tests for business logic
│       ├── components/       # Components used in this module
│       ├── helpers/          # Functions with reusable logic
│       ├── hooks/            # Custom hooks to manage services
│       ├── models/           # Data typings
│       ├── pages/            # Logic to render the view
│       ├── reducers/         # Featured reducers
│       └── services/         # Async services and API calls
├── shared/               # Reusable code with no domain dependency
│       ├── components/       # Reusable UI components with tests
│       ├── config/           # General settings and global variables
│       ├── hooks/            # Custom hooks
│       └── layouts/          # Main and other layouts
├── App.tsx               # Routes management
├── index.css             # Global styles
├── main.tsx              # Theme and QueryClient Providers
```

---

### Thanks for reading! 😀
