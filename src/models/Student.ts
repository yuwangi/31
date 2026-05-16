import { Person } from './Person';
import { Gender, Major, IEntity } from './types';

export class Student extends Person implements IEntity {
    constructor(
        public id: number,
        name: string,
        age: number,
        gender: Gender,
        public major: Major,
        public gpa: number
    ) {
        super(name, age, gender);
    }

    study(): void {
        console.log(`${this.name} is studying ${this.major}.`);
    }

    override introduce(): string {
        return `${super.introduce()} I am a student majoring in ${this.major} with a GPA of ${this.gpa}.`;
    }
}
