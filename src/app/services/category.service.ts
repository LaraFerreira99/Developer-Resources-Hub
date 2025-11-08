import { Injectable } from "@angular/core";

@Injectable({
    providedIn: "root"
})

export class CategoryService{
    
    private categories = [
        { id: 1, name: 'Frontend' },
        { id: 2, name: 'Backend' },
        { id: 3, name: 'DevOps' },
        { id: 4, name: 'General' }

    ];

    getCategories() {
        return this.categories;
    }

    getCategoryById(id: number) {
        return this.categories.find(category => category.id === id);
    }
}