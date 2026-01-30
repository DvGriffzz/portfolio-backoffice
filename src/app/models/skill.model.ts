export interface Skill {
  id: number;
  name: string;
  level: string; // "Beginner", "Intermediate", "Advanced", "Expert"
}

export interface SkillRequest {
  name: string;
  level: string;
}