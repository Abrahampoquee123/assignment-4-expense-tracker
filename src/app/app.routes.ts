import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard';
import { AddExpenseComponent } from './add-expense/add-expense';
import { ExpenseListComponent } from './expense-list/expense-list';
import { EditExpenseComponent } from './edit-expense/edit-expense';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'add', component: AddExpenseComponent },
  { path: 'expenses', component: ExpenseListComponent },
  { path: 'edit/:id', component: EditExpenseComponent }, // EXTRA CREDIT
  { path: '**', redirectTo: '' },
];
