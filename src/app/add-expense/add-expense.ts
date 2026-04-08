import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../services/expense.service';
import { ExpenseCategory } from '../models/expense';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-expense',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-expense.html',
})
export class AddExpenseComponent {
  private service = inject(ExpenseService);
  private router = inject(Router);

  title = '';
  amount: number | null = null;
  category: ExpenseCategory | '' = '';

  categories = this.service.categories;

  onSubmit() {
    if (!this.title || !this.amount || !this.category) return;

    this.service.addExpense({
      title: this.title,
      amount: this.amount,
      category: this.category,
    });

    this.router.navigateByUrl('/expenses');
  }
}
