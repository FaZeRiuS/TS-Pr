"use strict";
// Дані (масиви)
const professors = [
    { id: 1, name: "Dr. Ivanov", department: "Math" },
    { id: 2, name: "Prof. Petrenko", department: "CS" },
];
const classrooms = [
    { number: "A101", capacity: 30, hasProjector: true },
    { number: "B201", capacity: 20, hasProjector: false },
    { number: "C301", capacity: 50, hasProjector: true },
];
const courses = [
    { id: 1, name: "Calculus I", type: "Lecture" },
    { id: 2, name: "Algorithms", type: "Seminar" },
    { id: 3, name: "Physics Lab", type: "Lab" },
];
// Початковий порожній розклад — ScheduledLesson[] (з ідентифікаторами)
let schedule = [
    // приклад запису:
    {
        id: 1,
        courseId: 1,
        professorId: 1,
        classroomNumber: "A101",
        dayOfWeek: "Monday",
        timeSlot: "8:30-10:00",
    },
];
// Допоміжний генератор id для ScheduledLesson
let nextScheduledLessonId = schedule.length > 0 ? Math.max(...schedule.map(s => s.id)) + 1 : 1;
/* ========== Функції для роботи з даними ========== */
/**
 * Додає нового професора (перевіряє дублікати по id).
 */
function addProfessor(professor) {
    const exists = professors.some(p => p.id === professor.id);
    if (exists) {
        // Якщо професор з таким id вже є, просто ігноруємо (або можна кинути помилку)
        console.warn(`Professor with id ${professor.id} already exists. Skipping add.`);
        return;
    }
    professors.push(professor);
}
/**
 * validateLesson — перевіряє, чи створює урок конфлікт з існуючим розкладом.
 * Повертає ScheduleConflict при виявленому конфлікті, або null якщо все OK.
 */
function validateLesson(lesson) {
    // Перевірка конфлікту професора (одночасне заняття в один день/слот)
    const profConflict = schedule.find(s => s.professorId === lesson.professorId &&
        s.dayOfWeek === lesson.dayOfWeek &&
        s.timeSlot === lesson.timeSlot);
    if (profConflict) {
        return { type: "ProfessorConflict", lessonDetails: lesson };
    }
    // Перевірка конфлікту аудиторії (дві пари в одній аудиторії одночасно)
    const roomConflict = schedule.find(s => s.classroomNumber === lesson.classroomNumber &&
        s.dayOfWeek === lesson.dayOfWeek &&
        s.timeSlot === lesson.timeSlot);
    if (roomConflict) {
        return { type: "ClassroomConflict", lessonDetails: lesson };
    }
    return null;
}
/**
 * Додає заняття до розкладу, якщо немає конфліктів.
 * Повертає true при успіху, false при конфлікті або відсутності ресурсів.
 */
function addLesson(lesson) {
    // Перевірка існування course, professor та classroom
    const courseExists = courses.some(c => c.id === lesson.courseId);
    const profExists = professors.some(p => p.id === lesson.professorId);
    const classroomExists = classrooms.some(c => c.number === lesson.classroomNumber);
    if (!courseExists || !profExists || !classroomExists) {
        console.warn("One of referenced entities (course/professor/classroom) does not exist.");
        return false;
    }
    const conflict = validateLesson(lesson);
    if (conflict) {
        // Можна логувати тип конфлікту
        console.warn("Schedule conflict:", conflict.type);
        return false;
    }
    const newScheduled = { ...lesson, id: nextScheduledLessonId++ };
    schedule.push(newScheduled);
    return true;
}
/**
 * Повертає список номерів вільних аудиторій для вказаного слоту та дня.
 */
function findAvailableClassrooms(timeSlot, dayOfWeek) {
    // Номери аудиторій, які зайняті у вказаний час
    const occupied = new Set(schedule
        .filter(s => s.dayOfWeek === dayOfWeek && s.timeSlot === timeSlot)
        .map(s => s.classroomNumber));
    // Вільні — ті, номера яких немає в occupied
    return classrooms.filter(c => !occupied.has(c.number)).map(c => c.number);
}
/**
 * Повертає розклад конкретного професора (масив Lesson без id).
 */
function getProfessorSchedule(professorId) {
    return schedule
        .filter(s => s.professorId === professorId)
        .map(s => {
        const { id, ...lesson } = s;
        return lesson;
    });
}
/**
 * Повертає відсоток використання аудиторії за всі робочі дні та всі слоти:
 * utilization = (occupied_slots / total_possible_slots) * 100
 * Дні: Monday..Friday. Слоти — з TimeSlot union.
 */
const ALL_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const ALL_TIMESLOTS = [
    "8:30-10:00",
    "10:15-11:45",
    "12:15-13:45",
    "14:00-15:30",
    "15:45-17:15",
];
function getClassroomUtilization(classroomNumber) {
    const totalPossible = ALL_DAYS.length * ALL_TIMESLOTS.length; // 5 * 5 = 25
    const occupied = schedule.filter(s => s.classroomNumber === classroomNumber).length;
    const pct = (occupied / totalPossible) * 100;
    // округлю до 2 знаків
    return Math.round(pct * 100) / 100;
}
/**
 * Визначає найпопулярніший тип занять серед усіх запланованих уроків.
 * У випадку відсутності уроків повертає "Lecture" як значення за замовчуванням.
 */
function getMostPopularCourseType() {
    if (schedule.length === 0) {
        return "Lecture";
    }
    // Рахуємо по типах, мапимо через courses[]
    const counts = {
        Lecture: 0,
        Seminar: 0,
        Lab: 0,
        Practice: 0,
    };
    schedule.forEach(s => {
        const course = courses.find(c => c.id === s.courseId);
        if (course)
            counts[course.type] = (counts[course.type] || 0) + 1;
    });
    // Знаходимо максимальний
    let maxType = "Lecture";
    let maxCount = -1;
    Object.keys(counts).forEach(t => {
        if (counts[t] > maxCount) {
            maxCount = counts[t];
            maxType = t;
        }
    });
    return maxType;
}
/**
 * Змінює аудиторію для заняття з id = lessonId на newClassroomNumber, якщо це можливо.
 * Повертає true при успіху, false при конфлікті або відсутності уроку/аудиторії.
 */
function reassignClassroom(lessonId, newClassroomNumber) {
    const idx = schedule.findIndex(s => s.id === lessonId);
    if (idx === -1) {
        console.warn(`Lesson with id ${lessonId} not found.`);
        return false;
    }
    if (!classrooms.some(c => c.number === newClassroomNumber)) {
        console.warn(`Classroom ${newClassroomNumber} does not exist.`);
        return false;
    }
    const targetLesson = schedule[idx];
    // Перевірити, чи не зайнята нова аудиторія в той самий день/слот
    const conflict = schedule.find(s => s.classroomNumber === newClassroomNumber &&
        s.dayOfWeek === targetLesson.dayOfWeek &&
        s.timeSlot === targetLesson.timeSlot &&
        s.id !== lessonId);
    if (conflict) {
        console.warn("New classroom is occupied in the same day/time.");
        return false;
    }
    // Переназначаємо
    schedule[idx] = { ...targetLesson, classroomNumber: newClassroomNumber };
    return true;
}
/**
 * Видаляє заняття з розкладу за його id.
 */
function cancelLesson(lessonId) {
    schedule = schedule.filter(s => s.id !== lessonId);
}
/* ========== Приклади використання / базове тестування ========== */
// Додаємо професора
addProfessor({ id: 3, name: "Assoc. Prof. Kovalenko", department: "Physics" });
// Спроба додати конфліктного уроку (той самий професор, день і слот, інша аудиторія)
const newLesson1 = {
    courseId: 2,
    professorId: 1, // Dr. Ivanov вже має заняття Monday 8:30-10:00
    classroomNumber: "B201",
    dayOfWeek: "Monday",
    timeSlot: "8:30-10:00",
};
console.log("Add newLesson1 (expect false due to ProfessorConflict):", addLesson(newLesson1));
// Додаємо коректний урок
const newLesson2 = {
    courseId: 2,
    professorId: 2,
    classroomNumber: "B201",
    dayOfWeek: "Monday",
    timeSlot: "10:15-11:45",
};
console.log("Add newLesson2 (expect true):", addLesson(newLesson2));
// Пошук вільних аудиторій у Monday 8:30-10:00
console.log("Available on Monday 8:30-10:00:", findAvailableClassrooms("8:30-10:00", "Monday"));
// Розклад професора 2
console.log("Professor 2 schedule:", getProfessorSchedule(2));
// Використання аудиторії A101
console.log("Utilization A101 (%):", getClassroomUtilization("A101"));
// Найпопулярніший тип занять
console.log("Most popular course type:", getMostPopularCourseType());
// Зміна аудиторії для уроку з id=1
console.log("Reassign lesson 1 to B201 (may fail if occupied):", reassignClassroom(1, "B201"));
// Відміна заняття id=1
cancelLesson(1);
console.log("Schedule after cancelling lesson 1:", schedule);
