# NeoStash Architecture

## Folder Structure

The project leverages **Expo Router** for file-based routing. The main structure looks like this:

```
NEOSTASH/
├── src/
│   ├── app/                # Expo Router pages and layouts
│   │   ├── _layout.tsx     # Main Stack navigation & Theme Provider
│   │   ├── index.tsx       # Home Screen (Mood Grid)
│   │   ├── create.tsx      # Create Mood Modal
│   │   ├── settings.tsx    # App Settings
│   │   └── mood/
│   │       └── [id].tsx    # Dynamic Mood Detail Screen
│   ├── components/         # Reusable UI components
│   │   └── ShareIntentHandler.tsx # Handles incoming content from other apps
│   ├── theme/              # Centralized styling
│   │   └── colors.ts       # Dark-mode color palette
│   └── types.ts            # TypeScript definitions reflecting DB schema
├── supabase/
│   ├── functions/          # Deno-based Edge Functions
│   │   └── ai_recommendations/
│   │       └── index.ts    # AI Recommendation endpoint
│   └── migrations/         # PostgreSQL schema migrations
│       └── 20260519093944_init_schema.sql
└── app.json                # Expo config (includes share intent plugin setup)
```

## Data Schema (Supabase)

Our data model revolves around the concept of a "Mood" encapsulating multiple "Content Items".

1. **`Moods` Table:**
   - The root container. Stores name, descriptive tags, color themes, and emojis.
   - Contains a boolean `ai_enabled` flag to toggle recommendations.

2. **`ContentItems` Table:**
   - Stores the actual content. Uses a flexible JSONB `payload` field so we can accommodate YouTube videos, Images, Text Notes, Voice Notes, and Web Links in a single table.
   - `type` enum defines the rendering strategy on the frontend.

3. **`AIRecommendations` Table:**
   - Populated by the Edge Functions. Stores YouTube IDs or Channel IDs suggested by the AI, along with a user-friendly `reason` and a relevancy `score`.

## Share Intent (Deep Linking)

NeoStash integrates deeply with iOS and Android share sheets using the `expo-share-intent` library.
1. The app registers a custom scheme (`neostash://`) in `app.json`.
2. When the user shares content to NeoStash, the `<ShareIntentHandler />` globally mounted in `_layout.tsx` intercepts the data payload.
3. A native-feeling bottom sheet allows the user to directly assign the shared link to an existing Mood or use AI to auto-categorize.

## AI Layer & Edge Functions

Rather than storing heavy API keys in the client, AI logic runs on Supabase Edge Functions.
- **Trigger:** The client calls `/functions/v1/ai_recommendations` with a `mood_id`.
- **Process:** 
  1. The function fetches the Mood's `ContentItems` via the Supabase Client.
  2. It hits the YouTube Data API to gather tags/categories from the existing content.
  3. It prompts OpenAI to find related topics and returns new video IDs.
  4. The recommendations are inserted into the database.
- **Client Render:** The frontend listens to the `AIRecommendations` table and displays the new cards.
