import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ExpenseService } from '../services/expense.service';
import { Expense } from '../models/expense';

@Component({
  selector: 'app-edit-expense',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-expense.html',
})
export class EditExpenseComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(ExpenseService);

  expense!: Expense;
  categories = this.service.categories;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    const found = this.service.expenses().find(e => e.id === id);

    if (!found) {
      this.router.navigateByUrl('/expenses');
      return;
    }

    this.expense = { ...found };
  }

  onSubmit() {
    this.service.updateExpense(this.expense);
    this.router.navigateByUrl('/expenses');
  }
}
