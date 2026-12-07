import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { Course } from "./course.entity.js";


@Entity()
export class Department {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    name: string;

    @ManyToMany(() => Course, (course) => course.departments)
    @JoinTable({
        name: "course_departments_department",
        joinColumn: {
            name: "departmentId",
            referencedColumnName: "id",
        },
        inverseJoinColumn: {
            name: "courseId",
            referencedColumnName: "id"
        }
    })
    courses: Course[];
}
