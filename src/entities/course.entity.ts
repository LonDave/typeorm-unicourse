import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn, VirtualColumn } from "typeorm";
import { Student } from "./student.entity.js";
import { Department } from "./department.entity.js";
import { ExamReview } from "./examReview.entity.js";

@Index("IDX_academicYear_title", ["academicYear", "title"])
@Entity()
export class Course {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column()
    professor: string;

    @Column()
    academicYear: number;

    @Column()
    cfu: number;

    @Column({ type: "varchar", nullable: true })
    syllabus: string | null;

    @CreateDateColumn()
    createdAt: Date;

    @DeleteDateColumn({ type: "date", nullable: true })
    deletedAt: Date | null;

    @VirtualColumn({
        type: "real",
        query: (alias) => `
            SELECT AVG(er."grade")
            FROM "exam_review" er
            JOIN "student" s ON s."id" = er."studentId"
            WHERE er."courseId" = ${alias}."id"
            AND s."deletedAt" IS NULL
        `
    })
    averageGrade: number | null;

    @ManyToMany(() => Student, (student) => student.studyPlan)
    @JoinTable({
        name: "student_courses_course",
        joinColumn: {
            name: "courseId",
            referencedColumnName: "id"
        },
        inverseJoinColumn: {
            name: "studentId",
            referencedColumnName: "id"
        }
    })
    attending: Student[];

    @ManyToMany(() => Department, (department) => department.courses)
    departments: Department[];


    @OneToMany(() => ExamReview, (examreview) => examreview.course)
    courseExams: ExamReview[];
}