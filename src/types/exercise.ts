export type ExerciseQuestion = {
  sentence: string;
  options: string[];
  answer: string;
  explanation: string;
};

export type Exercise = {
  level: "A1" | "A2" | "B1" | "B2";
  title: string;
  description: string;
  rule: string;
  tip: string;
  questions: ExerciseQuestion[];
};
