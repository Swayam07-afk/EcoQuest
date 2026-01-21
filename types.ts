
export interface UserProgress {
  points: number;
  level: number;
  completedLessons: string[];
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface Lesson {
  id: string;
  title: string;
  category: 'Recycling' | 'Energy' | 'Water' | 'Biodiversity' | 'Food' | 'Fashion' | 'Climate';
  difficulty: 'Beginner' | 'Intermediate' | 'Expert';
  points: number;
  content: string;
  quiz: Question[];
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}
