# Contributing to NeoStash

Welcome to the NeoStash project! Whether you're fixing a bug, adding a new ContentItem type, or improving the AI recommendation engine, your help is appreciated.

## Getting Started

1. **Clone the repository:**
   Ensure you are on the `main` branch and have pulled the latest changes.

2. **Install dependencies:**
   ```bash
   yarn install
   ```

3. **Supabase Local Development:**
   We heavily rely on Supabase for the database, auth, and edge functions. 
   - Make sure Docker is running on your machine.
   - Run `npx supabase start` to spin up the local database. This command automatically applies the migrations in `supabase/migrations/`.
   - The CLI will print out your local `API URL` and `anon key`. You will need to put these into a `.env` file at the root of your React Native project if you intend to test client-side data fetching.

## Making Database Changes

If you need to change the database schema (e.g., adding a new table or modifying the `ContentItems` payload structure):

1. **Create a new migration:**
   ```bash
   npx supabase migration new your_migration_name
   ```
2. **Write your SQL:**
   Open the newly generated `.sql` file in `supabase/migrations/` and add your table definitions or ALTER statements.
3. **Apply the migration locally:**
   ```bash
   npx supabase db reset
   ```
   *Note: This drops and recreates the local database. If you have seed data, add it to `supabase/seed.sql`.*

## Edge Functions

Our AI logic lives in `supabase/functions/`.

- To test the edge functions locally, Supabase serves them automatically when you run `npx supabase start`. 
- If you make changes to a function, you can invoke it using `curl` or Postman targeting `http://localhost:54321/functions/v1/ai_recommendations`.
- Remember to configure your `.env` within the `supabase/` directory if your edge function requires external API keys (like OpenAI).

## React Native Architecture

- We use **Expo Router**. When adding a new screen, simply create a new `.tsx` file in the appropriate directory inside `src/app/`.
- **Styling:** We use standard `StyleSheet`. Try to rely on the colors exported from `src/theme/colors.ts` to ensure consistency with the dark-mode aesthetic.
- **Deep Linking:** If modifying the share extension, test thoroughly on both iOS Simulator (by sharing a link from Safari) and Android Emulator.

Happy coding!
