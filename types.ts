export interface Story {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  category: 'Familia' | 'Biblia' | 'Mensaje';
}

// FIX: Add the missing StoryIdea interface, which is used by StoryIdeaGenerator.tsx and geminiService.ts.
export interface StoryIdea {
  title: string;
  prompt: string;
}
