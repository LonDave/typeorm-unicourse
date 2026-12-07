// ! COMMENTATO PERCHE' DOPO PRIMO UTILIZZO NON SERVE
// import { AppDataSource } from "../config/typeorm.conf.js";
// import { Course } from "../entities/course.entity.js";
// import { Student } from "../entities/student.entity.js";

// async function PopolaDatabase(): Promise<void> {

//     await AppDataSource.initialize()

//     try {
//         await AppDataSource.transaction(async manager => {

//             const repoStudents = manager.getRepository(Student);
//             const repoCourses = manager.getRepository(Course);

//             const courseOne = await repoCourses.save(repoCourses.create({
//                 title: "Microbiologia",
//                 professor: "P.Okey",
//                 academicYear: 2025,
//                 cfu: 67,
//                 department: "Farmacia"
//             }));

//             const courseTwo = await repoCourses.save(repoCourses.create({
//                 title: "SQL",
//                 professor: "Top G",
//                 academicYear: 2026,
//                 cfu: 76,
//                 department: "Informatica"
//             }));

//             const courseThree = await repoCourses.save(repoCourses.create({
//                 title: "Orientamento",
//                 professor: "P.Budda",
//                 academicYear: 2026,
//                 cfu: 10,
//                 department: "Informatica"
//             }));

//             await repoStudents.save(repoStudents.create({
//                 email: "studenteUno@email.em",
//                 matricola: "ST1DVER0FKR456S1",
//                 bio: "bioDelloStudenteUno",
//                 studyPlan: [courseOne, courseTwo]
//             }));

//             await repoStudents.save(repoStudents.create({
//                 email: "studenteDue@email.em",
//                 matricola: "ST2DVRT0FKR536S2",
//                 bio: "bioDelloStudenteDue",
//                 studyPlan: [courseTwo, courseThree]
//             }));
//         })
//     } finally {
//         await AppDataSource.destroy();
//     }
// }

// PopolaDatabase().catch(err => {
//     console.log(err);
//     process.exitCode = 1;
// })