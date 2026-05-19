export type Mood = {
  id: string;
  name: string;
  description?: string;
  color: string;
  icon: string;
  tags: string[];
  ai_enabled: boolean;
  created_at: string;
  updated_at: string;
};

export type ContentType = 'youtube' | 'image' | 'voice' | 'link' | 'note';
export type ContentSource = 'manual' | 'deeplink' | 'ai_suggested';

export type ContentItem = {
  id: string;
  mood_id: string;
  type: ContentType;
  payload: any; // Will refine based on type
  source: ContentSource;
  added_at: string;
};

export type AIRecommendation = {
  id: string;
  mood_id: string;
  type: 'video' | 'creator';
  external_id: string;
  reason: string;
  score: number;
  dismissed: boolean;
  added_to_mood: boolean;
  created_at: string;
};
