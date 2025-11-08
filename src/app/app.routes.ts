import { Routes } from '@angular/router';
import { ResourceListComponent } from './pages/resource-list/resource-list.component';
import { ResourceNewEditComponent } from './pages/resource-new-edit/resource-new-edit.component';

export const routes: Routes = [
    { path: '', component: ResourceListComponent },
    { path: 'add', component: ResourceNewEditComponent },
    { path: 'edit/:id', component: ResourceNewEditComponent },
    { path: '**', redirectTo: '' }
  ];
  

