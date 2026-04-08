import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseService } from '../services/expense.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
})
export class DashboardComponent {
  private service = inject(ExpenseService);

  totalExpense = this.service.totalExpense;
  transactionCount = this.service.transactionCount;
  highestExpense = this.service.highestExpense;
  averageExpense = this.service.averageExpense;
}
