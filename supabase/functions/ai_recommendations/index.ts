import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { mood_id } = await req.json();
    if (!mood_id) {
      throw new Error("mood_id is required");
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const supabaseKey = Deno.env.get("SUPABASE_ANON_KEY") ?? "";
    
    // Create Supabase client
    const supabase = createClient(supabaseUrl, supabaseKey, {
      global: { headers: { Authorization: req.headers.get("Authorization")! } }
    });

    // 1. Fetch existing YouTube content for this mood
    const { data: contentItems, error } = await supabase
      .from("content_items")
      .select("payload")
      .eq("mood_id", mood_id)
      .eq("type", "youtube");

    if (error) throw error;

    if (!contentItems || contentItems.length === 0) {
      return new Response(
        JSON.stringify({ message: "No YouTube videos found in this mood to base recommendations on." }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // 2. Here we would call the YouTube Data API to analyze tags and categories of existing videos.
    // 3. Then we would call OpenAI/Claude to generate a list of recommended search queries.
    // 4. Then we would search YouTube for those queries to get new video IDs.
    // 5. Finally, use OpenAI to generate a "reason" for each recommendation.
    
    // MOCKING the AI recommendation response for demonstration
    const mockRecommendations = [
      {
        mood_id: mood_id,
        type: "video",
        external_id: "dQw4w9WgXcQ", // Never gonna give you up
        reason: "Since you added a lot of classic internet culture videos.",
        score: 0.95
      },
      {
        mood_id: mood_id,
        type: "creator",
        external_id: "UCBJycsmduvjIGv0x5w0xJ4g", // MKBHD
        reason: "You seem to like high quality tech reviews based on your recent adds.",
        score: 0.88
      }
    ];

    // Insert recommendations into the database
    const { data: insertedData, error: insertError } = await supabase
      .from("ai_recommendations")
      .insert(mockRecommendations)
      .select();

    if (insertError) throw insertError;

    return new Response(
      JSON.stringify({ success: true, recommendations: insertedData }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
