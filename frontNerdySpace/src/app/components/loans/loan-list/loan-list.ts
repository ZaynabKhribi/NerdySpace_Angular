import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LoanService } from '../../../services/loan.service';

@Component({
  selector: 'app-loan-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './loan-list.html',
  styleUrl: './loan-list.css',
})
export class LoanList implements OnInit {
  loans: any[] = [];
  filteredLoans: any[] = [];
  searchTerm: string = '';
  loading: boolean = false;

constructor(
    private loanService: LoanService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadLoans();
  }

 loadLoans(): void {
    this.loading = true;
    this.loanService.getLoans().subscribe(
      (data: any) => {
        this.loans = data;
        this.filteredLoans = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      (err: any) => {
        console.log(err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    );
  }

  filterLoans(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredLoans = this.loans.filter(loan =>
      loan.status.toLowerCase().includes(term) ||
      (loan.book?.title && loan.book.title.toLowerCase().includes(term)) ||
      (loan.member?.firstName && (loan.member.firstName + ' ' + loan.member.lastName).toLowerCase().includes(term))
    );
  }

  deleteLoan(loan: any): void {
    if (confirm('Are you sure you want to delete this loan record?')) {
      this.loanService.deleteLoan(loan._id).subscribe(
        () => {
          const index = this.loans.indexOf(loan);
          if (index !== -1) this.loans.splice(index, 1);
          this.filterLoans();
        },
        (err: any) => console.log(err)
      );
    }
  }

  returnBook(loan: any): void {
    const updated = { ...loan, status: 'returned', returnDate: new Date().toISOString(), book: loan.book?._id || loan.book, member: loan.member?._id || loan.member };
    this.loanService.updateLoan(loan._id, updated).subscribe(
      () => this.loadLoans(),
      (err: any) => console.log(err)
    );
  }
}
