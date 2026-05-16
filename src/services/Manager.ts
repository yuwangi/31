import { IEntity } from '../models/types';

export class Manager<T extends IEntity> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    remove(id: number): boolean {
        const index = this.items.findIndex(item => item.id === id);
        if (index !== -1) {
            this.items.splice(index, 1);
            return true;
        }
        return false;
    }

    update(id: number, newItem: Partial<T>): boolean {
        const index = this.items.findIndex(item => item.id === id);
        if (index !== -1) {
            Object.assign(this.items[index], newItem);
            return true;
        }
        return false;
    }

    get(id: number): T | undefined {
        return this.items.find(item => item.id === id);
    }

    getAll(): T[] {
        return this.items;
    }
}
