import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseItemComponent } from '../expense-item/expense-item';
import { ExpenseService } from '../services/expense.service';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [CommonModule, ExpenseItemComponent],
  templateUrl: './expense-list.html',
})
export class ExpenseListComponent {
  private service = inject(ExpenseService);
  expenses = this.service.expenses;

  onDelete(id: string) {
    this.service.deleteExpense(id);
  }
}
