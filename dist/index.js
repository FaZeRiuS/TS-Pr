"use strict";
// Enum для статусу студента
var StudentStatus;
(function (StudentStatus) {
    StudentStatus[StudentStatus["Active"] = 0] = "Active";
    StudentStatus[StudentStatus["Academic_Leave"] = 1] = "Academic_Leave";
    StudentStatus[StudentStatus["Graduated"] = 2] = "Graduated";
    StudentStatus[StudentStatus["Expelled"] = 3] = "Expelled";
})(StudentStatus || (StudentStatus = {}));
// Enum для типу курсу
var CourseType;
(function (CourseType) {
    CourseType[CourseType["Mandatory"] = 0] = "Mandatory";
    CourseType[CourseType["Optional"] = 1] = "Optional";
    CourseType[CourseType["Special"] = 2] = "Special";
})(CourseType || (CourseType = {}));
// Enum для семестру
var Semester;
(function (Semester) {
    Semester[Semester["First"] = 0] = "First";
    Semester[Semester["Second"] = 1] = "Second";
})(Semester || (Semester = {}));
// Enum для оцінок
var GradeValue;
(function (GradeValue) {
    GradeValue[GradeValue["Excellent"] = 5] = "Excellent";
    GradeValue[GradeValue["Good"] = 4] = "Good";
    GradeValue[GradeValue["Satisfactory"] = 3] = "Satisfactory";
    GradeValue[GradeValue["Unsatisfactory"] = 2] = "Unsatisfactory";
})(GradeValue || (GradeValue = {}));
// Enum для факультетів
var Faculty;
(function (Faculty) {
    Faculty[Faculty["Computer_Science"] = 0] = "Computer_Science";
    Faculty[Faculty["Economics"] = 1] = "Economics";
    Faculty[Faculty["Law"] = 2] = "Law";
    Faculty[Faculty["Engineering"] = 3] = "Engineering";
})(Faculty || (Faculty = {}));
// Клас системи управління університетом
class UniversityManagementSystem {
    constructor() {
        this.students = [];
        this.courses = [];
        this.grades = [];
        this.registrations = new Map(); // studentId -> courseIds
        this.nextStudentId = 1;
        this.nextCourseId = 1;
    }
    // Додавання нового студента
    enrollStudent(studentData) {
        const newStudent = { id: this.nextStudentId++, ...studentData };
        this.students.push(newStudent);
        return newStudent;
    }
    // Реєстрація студента на курс
    registerForCourse(studentId, courseId) {
        const student = this.students.find(s => s.id === studentId);
        const course = this.courses.find(c => c.id === courseId);
        if (!student || !course)
            throw new Error("Студент або курс не знайдено");
        if (student.faculty !== course.faculty)
            throw new Error("Факультет студента не збігається з факультетом курсу");
        const registeredStudents = this.getCourseRegistrations(courseId);
        if (registeredStudents.length >= course.maxStudents)
            throw new Error("Курс переповнений");
        if (!this.registrations.has(studentId)) {
            this.registrations.set(studentId, []);
        }
        this.registrations.get(studentId).push(courseId);
    }
    // Виставлення оцінки
    setGrade(studentId, courseId, grade) {
        const studentCourses = this.registrations.get(studentId) || [];
        if (!studentCourses.includes(courseId))
            throw new Error("Студент не зареєстрований на курс");
        const course = this.courses.find(c => c.id === courseId);
        this.grades.push({ studentId, courseId, grade, date: new Date(), semester: course.semester });
    }
    // Оновлення статусу студента
    updateStudentStatus(studentId, newStatus) {
        const student = this.students.find(s => s.id === studentId);
        if (!student)
            throw new Error("Студент не знайдений");
        // Валідація переходів статусу (можна додати детальніші правила)
        if (student.status === StudentStatus.Expelled && newStatus !== StudentStatus.Expelled) {
            throw new Error("Неможливо змінити статус від expelled на інший");
        }
        student.status = newStatus;
    }
    // Повернення студентів по факультету
    getStudentsByFaculty(faculty) {
        return this.students.filter(s => s.faculty === faculty);
    }
    // Повернення оцінок студента
    getStudentGrades(studentId) {
        return this.grades.filter(g => g.studentId === studentId);
    }
    // Повернення доступних курсів по факультету та семестру
    getAvailableCourses(faculty, semester) {
        return this.courses.filter(c => c.faculty === faculty && c.semester === semester);
    }
    // Обчислення середньої оцінки студента
    calculateAverageGrade(studentId) {
        const studentGrades = this.getStudentGrades(studentId);
        if (studentGrades.length === 0)
            return 0;
        const total = studentGrades.reduce((sum, g) => sum + g.grade, 0);
        return total / studentGrades.length;
    }
    // Додавання нового курсу
    addCourse(courseData) {
        const newCourse = { id: this.nextCourseId++, ...courseData };
        this.courses.push(newCourse);
        return newCourse;
    }
    // Отримання списку студентів, які заробили Excellent по факультету
    getTopStudentsByFaculty(faculty) {
        return this.students.filter(student => student.faculty === faculty &&
            this.getStudentGrades(student.id).some(g => g.grade === GradeValue.Excellent));
    }
    // Допоміжний метод для отримання студентів, зареєстрованих на курс
    getCourseRegistrations(courseId) {
        const studentIds = [];
        this.registrations.forEach((courses, studentId) => {
            if (courses.includes(courseId))
                studentIds.push(studentId);
        });
        return studentIds;
    }
}
// Приклад використання:
const ums = new UniversityManagementSystem();
const student1 = ums.enrollStudent({ fullName: "Ivan Ivanov", faculty: Faculty.Computer_Science, year: 1, status: StudentStatus.Active, enrollmentDate: new Date(), groupNumber: "CS101" });
const course1 = ums.addCourse({ name: "Algorithms", type: CourseType.Mandatory, credits: 5, semester: Semester.First, faculty: Faculty.Computer_Science, maxStudents: 30 });
ums.registerForCourse(student1.id, course1.id);
ums.setGrade(student1.id, course1.id, GradeValue.Excellent);
console.log("Середня оцінка:", ums.calculateAverageGrade(student1.id));
console.log("Відмінники факультету CS:", ums.getTopStudentsByFaculty(Faculty.Computer_Science));
