import { Injectable, computed, signal } from '@angular/core';
import { Expense, ExpenseCategory } from '../models/expense';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private _expenses = signal<Expense[]>([
    { id: '1', title: 'Laptop', amount: 3999.99, category: 'Work' },
    { id: '2', title: 'Groceries', amount: 500, category: 'Grocery' },
    { id: '3', title: 'Utilities', amount: 400, category: 'Utilities' },
    { id: '4', title: 'Clothes', amount: 300, category: 'Shopping' },
    { id: '5', title: 'Dinner', amount: 170.73, category: 'Food' },
  ]);

  private _categories = signal<ExpenseCategory[]>([
    'Work',
    'Personal',
    'Grocery',
    'Utilities',
    'Shopping',
    'Travel',
    'Food',
  ]);

  expenses = this._expenses.asReadonly();
  categories = this._categories.asReadonly();

  totalExpense = computed(() =>
    this._expenses().reduce((sum, e) => sum + e.amount, 0)
  );

  transactionCount = computed(() => this._expenses().length);

  highestExpense = computed(() =>
    Math.max(...this._expenses().map(e => e.amount))
  );

  averageExpense = computed(() =>
    this.transactionCount() === 0
      ? 0
      : this.totalExpense() / this.transactionCount()
  );

  addExpense(expense: Omit<Expense, 'id'>) {
    this._expenses.update(list => [
      ...list,
      { ...expense, id: crypto.randomUUID() },
    ]);
  }

  deleteExpense(id: string) {
    this._expenses.update(list => list.filter(e => e.id !== id));
  }

  updateExpense(updated: Expense) {
    this._expenses.update(list =>
      list.map(e => (e.id === updated.id ? updated : e))
    );
  }
}
