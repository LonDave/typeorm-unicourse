import { Column, CreateDateColumn, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { Course } from "./course.entity.js";

@Entity()
export class Student {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    matricola: string;

    @Column({ unique: true })
    email: string;

    @Column({ type: "varchar", length: 255, nullable: true })
    bio: string | null;

    @CreateDateColumn()
    createdAt: Date;

    @ManyToMany(() => Course, (course) => course.attending)
    studyPlan: Course[];
}