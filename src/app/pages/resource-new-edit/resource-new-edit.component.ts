import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { ResourceService } from '../../services/resource.service';
import { Resource } from '../../models/Resource';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/Category';
import { MatCardModule } from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';


@Component({
  selector: 'app-resource-new-edit',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './resource-new-edit.component.html',
  styleUrl: './resource-new-edit.component.css'
})
export class ResourceNewEditComponent implements OnInit {

  id: string | null = null;
  categories: Category[] = [];
  form!:FormGroup; // Initialized in ngOnInit

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private rs: ResourceService,
    private ct: CategoryService
  ) {}

  ngOnInit(): void {

    this.categories = this.ct.getCategories();

    this.form = this.fb.group({
      title: ['', Validators.required],
      url: ['', [Validators.required, Validators.pattern(/^(https?:\/\/).+/i)]],
      category: [0]
    });
    
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      const resource = this.rs.getById(this.id);
      if (resource) this.form.patchValue(resource);
    }
  }

  
  onSubmit(): void {
    if (this.form.invalid) return;

    const { title, url, category } = this.form.value;
    if (this.id) {
      this.rs.updateResource({ ...this.form.value, id: this.id });
    } else {
      this.rs.addResource({ title, url, category });
      
    }

    this.router.navigate(['/']); 
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}
