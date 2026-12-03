import { Routes } from '@angular/router';
import { OlympicTableComponent } from './olympic-table-component/olympic-table-component';
import { PaginationMatComponent } from './pagination-mat-component/pagination-mat-component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'pagination',
    pathMatch: 'full',
  },
  {
    path: 'pagination',
    component: OlympicTableComponent,
  },
  {
    path: 'mat-pagination',
    component: PaginationMatComponent,
  },
];
