# NeoStash

A mood-based content organizer where each "Mood" acts like a personalized home feed — mixing YouTube videos, images, voice notes, and links in one curated space.

NeoStash provides a premium, dark-mode first aesthetic where users can save content on the go and receive intelligent AI recommendations based on what they curate.

## Features

- **Mood Feeds:** Create distinct visual spaces (Moods) for different interests (e.g., "DSA Grind", "Late Night Vibes").
- **Dynamic Theming:** Each Mood dictates the UI accent color of its own feed.
- **Deep Linking / Share Extension:** Instantly save content (YouTube videos, images, links) from anywhere on your phone natively into NeoStash using the iOS Share Sheet or Android Intent.
- **AI Recommendations:** Automatically categorizes shared content and suggests new YouTube videos based on a Mood's existing library.

## Tech Stack

- **Frontend:** React Native (Expo Managed Workflow) using Expo Router for navigation.
- **Backend / Database:** Supabase (PostgreSQL) for Auth, Database, and Storage.
- **Serverless Logic:** Supabase Edge Functions (Deno) for interacting with the YouTube Data API and OpenAI/Claude.
- **Styling:** Standard React Native `StyleSheet` with a custom dark-mode token system.
- **Share Extension:** `expo-share-intent` for seamless native sharing support.

## Getting Started

### Prerequisites
- Node.js (v18+)
- Yarn or npm
- [Supabase CLI](https://supabase.com/docs/guides/cli) installed locally (`brew install supabase/tap/supabase` on Mac)
- Expo CLI

### 1. Supabase Local Setup

This project uses local Supabase for development so you don't need a cloud project to get started.

```bash
# Initialize and start the local Supabase instance
npx supabase start

# The initial schema migration (Moods, ContentItems, AIRecommendations) is already included.
# Once started, your local API URL and anon key will be printed in the terminal.
```

### 2. Run the App

```bash
# Install dependencies
yarn install

# Start the Expo development server
yarn ios     # For iOS Simulator
# OR
yarn android # For Android Emulator
```

## Documentation

For a deeper dive into how this app is built, check out the following docs:
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Learn about the app structure, data models, and Edge Functions.
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Guidelines on how to add features, handle migrations, and test.

## Environment Variables
When moving to production or testing AI locally, you'll need to set the following in your Supabase Edge Function environment:
- `YOUTUBE_API_KEY`: Your YouTube Data API v3 key.
- `OPENAI_API_KEY`: Your OpenAI API key for suggestions.
