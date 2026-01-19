# Pokemon TCG Master Set Tracker

A digital collector's room application for tracking Pokemon TCG Master Set completion.

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Privy.io Configuration

This application uses Privy.io for authentication. To enable authentication:

1. Create a Privy account at [https://dashboard.privy.io](https://dashboard.privy.io)
2. Create a new application
3. Copy your App ID
4. Create a `.env.local` file in the project root:
   ```bash
   cp .env.local.example .env.local
   ```
5. Update `NEXT_PUBLIC_PRIVY_APP_ID` with your Privy App ID

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

### Type Check

```bash
npm run typecheck
```

## Authentication

The application supports authentication via:
- Google OAuth
- Discord OAuth
- Apple OAuth
- Email OTP

Note: No crypto wallet is required for authentication.

## Project Structure

- `app/` - Next.js app router pages
- `components/` - React components
- `lib/` - Utility functions and stores
- `app/login/` - Login page
- `app/shelf/` - Main shelf view (authenticated)
