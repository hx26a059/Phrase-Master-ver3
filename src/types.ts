export interface AlternativePhrase {
  phrase: string;
  nuance: string;
  nuance_en?: string;
}

export interface Evaluation {
  npc_reaction: string;
  score: number;
  explanation: string;
  explanation_en?: string;
  alternative_phrases: AlternativePhrase[];
  cultural_note: string;
  cultural_note_en?: string;
}

export interface Scenario {
  npc_role: string;
  npc_dialogue: string;
  description: string;
  description_en?: string;
  target_sentence: string;
}

export interface GameResponse {
  evaluation: Evaluation | null;
  next_scenario: Scenario;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
