import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToMany, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Course } from "./course.entity.js";
import { ExamReview } from "./examReview.entity.js";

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

    @Column({ default: true })
    isActive: boolean;

    @CreateDateColumn()
    createdAt: Date;

    @DeleteDateColumn({ type: "date", nullable: true })
    deletedAt: Date | null;

    @ManyToMany(() => Course, (course) => course.attending)
    studyPlan: Course[];

    @OneToMany(() => ExamReview, (examreview) => examreview.student)
    studentsExams: ExamReview[];
}