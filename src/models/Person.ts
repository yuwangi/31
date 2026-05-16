import { Gender } from './types';

export class Person {
    constructor(
        public name: string,
        public age: number,
        public gender: Gender
    ) {}

    introduce(): string {
        return `Hi, I'm ${this.name}, ${this.age} years old.`;
    }
}
