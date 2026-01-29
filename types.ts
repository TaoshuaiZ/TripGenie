
export interface TravelGuide {
  id: string;
  title: string;
  destination: string;
  days: number;
  budget: string;
  author: {
    name: string;
    avatar: string;
  };
  rating: number;
  imageUrl: string;
  tags: string[];
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
}

export interface SearchState {
  destination: string;
  category: 'popular' | 'nature' | 'culture' | 'food' | 'adventure';
}

export type ViewType = 'home' | 'search-results' | 'ai-planner' | 'profile' | 'guide-detail';
