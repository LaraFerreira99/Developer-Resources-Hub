import { Component, EventEmitter, Input, Output } from '@angular/core';

import {MatSelectModule} from '@angular/material/select';
import { Category } from '../../models/Category';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-filter-panel',
  imports: [CommonModule, FormsModule,MatSelectModule],
  templateUrl: './filter-panel.component.html'
})

export class FilterPanelComponent {
  @Input() categories: Category[] = [];
  @Output() categoryChange = new EventEmitter<number>();

  selected = 0;

  onSelectCategory() {
    this.categoryChange.emit(this.selected);
  }
}
