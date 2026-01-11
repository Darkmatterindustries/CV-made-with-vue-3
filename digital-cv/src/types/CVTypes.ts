// src/types/CVTypes.ts

export interface Skill {
  id: number;
  name: string;
  proficiency: number; // Scale of 1 to 10
  category: 'Frontend' | 'Backend' | 'Soft Skills'; // This acts like an Enum in C++
}