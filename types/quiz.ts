export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correct: number;       // index de la bonne réponse
  explanation: string;
}

export interface QuizData {
  id: number;
  title: string;
  questions: QuizQuestion[];
}

export interface QuizSettings {
  questions: number;
  language: "fr" | "en" | "es";
  mode: "revision" | "examen";
}
