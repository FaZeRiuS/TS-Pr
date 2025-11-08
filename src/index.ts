// Enum для статусу студента
enum StudentStatus {
    Active,
    Academic_Leave,
    Graduated,
    Expelled
}

// Enum для типу курсу
enum CourseType {
    Mandatory,
    Optional,
    Special
}

// Enum для семестру
enum Semester {
    First,
    Second
}

// Enum для оцінок
enum GradeValue {
    Excellent = 5,
    Good = 4,
    Satisfactory = 3,
    Unsatisfactory = 2
}

// Enum для факультетів
enum Faculty {
    Computer_Science,
    Economics,
    Law,
    Engineering
}

// Інтерфейс студента
interface Student {
    id: number;
    fullName: string;
    faculty: Faculty;
    year: number;
    status: StudentStatus;
    enrollmentDate: Date;
    groupNumber: string;
}

// Інтерфейс курсу
interface Course {
    id: number;
    name: string;
    type: CourseType;
    credits: number;
    semester: Semester;
    faculty: Faculty;
    maxStudents: number;
}

// Інтерфейс оцінки
interface Grade {
    studentId: number;
    courseId: number;
    grade: GradeValue;
    date: Date;
    semester: Semester;
}

// Клас системи управління університетом
class UniversityManagementSystem {
    private students: Student[] = [];
    private courses: Course[] = [];
    private grades: Grade[] = [];
    private registrations: Map<number, number[]> = new Map(); // studentId -> courseIds
    private nextStudentId: number = 1;
    private nextCourseId: number = 1;

    // Додавання нового студента
    enrollStudent(studentData: Omit<Student, "id">): Student {
        const newStudent: Student = { id: this.nextStudentId++, ...studentData };
        this.students.push(newStudent);
        return newStudent;
    }

    // Реєстрація студента на курс
    registerForCourse(studentId: number, courseId: number): void {
        const student = this.students.find(s => s.id === studentId);
        const course = this.courses.find(c => c.id === courseId);
        if (!student || !course) throw new Error("Студент або курс не знайдено");

        if (student.faculty !== course.faculty) throw new Error("Факультет студента не збігається з факультетом курсу");

        const registeredStudents = this.getCourseRegistrations(courseId);
        if (registeredStudents.length >= course.maxStudents) throw new Error("Курс переповнений");

        if (!this.registrations.has(studentId)) {
            this.registrations.set(studentId, []);
        }
        this.registrations.get(studentId)!.push(courseId);
    }

    // Виставлення оцінки
    setGrade(studentId: number, courseId: number, grade: GradeValue): void {
        const studentCourses = this.registrations.get(studentId) || [];
        if (!studentCourses.includes(courseId)) throw new Error("Студент не зареєстрований на курс");

        const course = this.courses.find(c => c.id === courseId)!;
        this.grades.push({ studentId, courseId, grade, date: new Date(), semester: course.semester });
    }

    // Оновлення статусу студента
    updateStudentStatus(studentId: number, newStatus: StudentStatus): void {
        const student = this.students.find(s => s.id === studentId);
        if (!student) throw new Error("Студент не знайдений");

        // Валідація переходів статусу (можна додати детальніші правила)
        if (student.status === StudentStatus.Expelled && newStatus !== StudentStatus.Expelled) {
            throw new Error("Неможливо змінити статус від expelled на інший");
        }

        student.status = newStatus;
    }

    // Повернення студентів по факультету
    getStudentsByFaculty(faculty: Faculty): Student[] {
        return this.students.filter(s => s.faculty === faculty);
    }

    // Повернення оцінок студента
    getStudentGrades(studentId: number): Grade[] {
        return this.grades.filter(g => g.studentId === studentId);
    }

    // Повернення доступних курсів по факультету та семестру
    getAvailableCourses(faculty: Faculty, semester: Semester): Course[] {
        return this.courses.filter(c => c.faculty === faculty && c.semester === semester);
    }

    // Обчислення середньої оцінки студента
    calculateAverageGrade(studentId: number): number {
        const studentGrades = this.getStudentGrades(studentId);
        if (studentGrades.length === 0) return 0;
        const total = studentGrades.reduce((sum, g) => sum + g.grade, 0);
        return total / studentGrades.length;
    }

    // Додавання нового курсу
    addCourse(courseData: Omit<Course, "id">): Course {
        const newCourse: Course = { id: this.nextCourseId++, ...courseData };
        this.courses.push(newCourse);
        return newCourse;
    }

    // Отримання списку студентів, які заробили Excellent по факультету
    getTopStudentsByFaculty(faculty: Faculty): Student[] {
        return this.students.filter(student => 
            student.faculty === faculty && 
            this.getStudentGrades(student.id).some(g => g.grade === GradeValue.Excellent)
        );
    }

    // Допоміжний метод для отримання студентів, зареєстрованих на курс
    private getCourseRegistrations(courseId: number): number[] {
        const studentIds: number[] = [];
        this.registrations.forEach((courses, studentId) => {
            if (courses.includes(courseId)) studentIds.push(studentId);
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
