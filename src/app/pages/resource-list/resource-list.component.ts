import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { ResourceService } from '../../services/resource.service';
import { Resource } from '../../models/Resource';
import { Category } from '../../models/Category';
import { CategoryService } from '../../services/category.service';
import { CommonModule } from '@angular/common';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import { FilterByCategoryPipe } from '../../pipes/filterByCategory.pipe';
import { Router } from '@angular/router';
import {MatTableModule} from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { FilterPanelComponent } from '../filter-panel/filter-panel.component';

@Component({
  selector: 'app-resource-list',
  imports: [
    CommonModule,      
    FilterPanelComponent,      
    FilterByCategoryPipe,
    MatIconModule,MatButtonModule,MatCardModule,MatTableModule
  ],
  templateUrl: './resource-list.component.html',
  styleUrls: ['./resource-list.component.css']
})


export class ResourceListComponent implements OnInit {

  displayedColumns: string[] = ['title', 'url', 'category', 'rating', 'actions'];
  resources$!: Observable<Resource[]> ;
  categoriesList: Category[]= [];
  selectedCategory = 0;


  constructor(
    private router: Router,
    private ct: CategoryService,
    private rs: ResourceService) 
  {}

  ngOnInit(): void {
    this.resources$ = this.rs.resources$;
    this.categoriesList = this.ct.getCategories();
  }

  onDelete(id: string) {
    if (confirm('Are you sure you want to delete this resource?')) {
      this.rs.deleteResource(id);
    }
  }

  onAdd(){
    this.router.navigate(['/add']);
  }

  onEdit(id: string) {
    this.router.navigate(['/edit', id]);
  }

  getCategoryName(id: number): string {
    const category = this.categoriesList.find(c => c.id === id);
    return category ? category.name : '--';
  }
  
  setRating(res: Resource, star: number): void {
    this.rs.setRating(res.id, star);
  }

  onFilter(category: number) {
    this.selectedCategory = category;
  }



}
