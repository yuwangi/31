import { Student } from './models/Student';
import { Manager } from './services/Manager';
import { Gender, Major } from './models/types';

const studentManager = new Manager<Student>();

console.log('--- Student Management System Started ---');

// 1. Add Students
console.log('\n[1] Adding Students...');
const s1 = new Student(1, 'Alice', 20, Gender.Female, Major.ComputerScience, 3.8);
const s2 = new Student(2, 'Bob', 21, Gender.Male, Major.Mathematics, 3.5);
const s3 = new Student(3, 'Charlie', 22, Gender.Male, Major.Physics, 3.2);

studentManager.add(s1);
studentManager.add(s2);
studentManager.add(s3);
console.log('Students added successfully.');

// 2. List All Students
console.log('\n[2] Listing All Students:');
studentManager.getAll().forEach(s => console.log(s.introduce()));

// 3. Update Student
console.log('\n[3] Updating Student (ID: 2)...');
const updated = studentManager.update(2, { gpa: 3.9, major: Major.ComputerScience });
if (updated) {
    console.log('Update successful. New details for ID 2:');
    const updatedStudent = studentManager.get(2);
    if (updatedStudent) console.log(updatedStudent.introduce());
}

// 4. Delete Student
console.log('\n[4] Deleting Student (ID: 3)...');
const deleted = studentManager.remove(3);
if (deleted) {
    console.log('Delete successful.');
}

// 5. Final List
console.log('\n[5] Final Student List:');
studentManager.getAll().forEach(s => console.log(`[ID: ${s.id}] ${s.name} - ${s.major}`));

console.log('\n--- System Test Complete ---');
