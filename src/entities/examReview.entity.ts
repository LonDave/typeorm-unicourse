import { Check, Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, RelationId, Unique, UpdateDateColumn, VersionColumn } from "typeorm";
import { Student } from "./student.entity.js";
import type { Relation } from "typeorm";
import { Course } from "./course.entity.js";

@Index("IDX_examReview_course", ["course"])
@Unique("UQ_review_courses_students", ["student", "course"])
@Check("CHK_examReviews_score", "typeof(grade) = 'integer' AND grade >= 18 AND grade <=30")
@Entity()
export class ExamReview {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "integer" })
    grade: number;

    @Column({ type: "text", nullable: true })
    comment: string | null;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @VersionColumn()
    verision: number;

    @ManyToOne(() => Student, (student) => student.studentsExams, {
        nullable: false,
        onDelete: "RESTRICT"
    })
    @JoinColumn({ name: "studentId" })
    student: Relation<Student>

    @ManyToOne(() => Course, (course) => course.courseExams, {
        nullable: false,
        onDelete: "RESTRICT"
    })
    @JoinColumn({ name: "courseId" })
    course: Relation<Course>

    // no migration required for RelationId
    @RelationId((examreview: ExamReview) => examreview.student)
    readonly studentId: number;

    @RelationId((examreview: ExamReview) => examreview.course)
    readonly courseId: number;

}