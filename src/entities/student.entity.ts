import { Column, CreateDateColumn, Entity, ManyToMany, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Course } from "./course.entity.js";
import { ExamReview } from "./examReviews.entity.js";

@Entity()
export class Student {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    matricola: string;

    @Column({ type: "varchar", nullable: true })
    firstName: string | null

    @Column({ type: "varchar", nullable: true })
    lastName: string | null

    @Column({ unique: true })
    email: string;

    @Column({ type: "varchar", length: 255, nullable: true })
    bio: string | null;

    @CreateDateColumn()
    createdAt: Date;

    @Column({ default: true })
    isActive: boolean;

    @ManyToMany(() => Course, (course) => course.attending)
    studyPlan: Course[];

    @OneToMany(() => ExamReview, (examreview) => examreview.student)
    studentsExams: ExamReview[];
}