import { Column, CreateDateColumn, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { Student } from "./student.entity.js";
import { Department } from "./department.entity.js";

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
    departments: Department[]
}