import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Expense } from '../models/expense';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-expense-item',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './expense-item.html',
})
export class ExpenseItemComponent {
  @Input() expense!: Expense;
  @Output() delete = new EventEmitter<string>();

  onDelete() {
    this.delete.emit(this.expense.id);
  }

  isHighExpense() {
    return this.expense.amount >= 1000;
  }
}
