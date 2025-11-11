import { Skill } from "./skill.model";

export interface Student {
    id: number;
    studentName: string;
    studentPhone: string;
    skill: Skill;
}
