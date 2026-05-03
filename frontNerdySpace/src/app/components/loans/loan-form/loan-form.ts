import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LoanService } from '../../../services/loan.service';
import { BookService } from '../../../services/book.service';
import { MemberService } from '../../../services/member.service';

@Component({
  selector: 'app-loan-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './loan-form.html',
  styleUrl: './loan-form.css',
})
export class LoanForm implements OnInit {
  formLoan!: FormGroup;
  isEditMode: boolean = false;
  loanId: string | null = null;
  books: any[] = [];
  members: any[] = [];

  constructor(
    private fb: FormBuilder,
    private loanService: LoanService,
    private bookService: BookService,
    private memberService: MemberService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const today = new Date().toISOString().substring(0, 10);
    const twoWeeks = new Date(Date.now() + 14 * 86400000).toISOString().substring(0, 10);

    this.formLoan = this.fb.group({
      book: ['', Validators.required],
      member: ['', Validators.required],
      loanDate: [today, Validators.required],
      dueDate: [twoWeeks, Validators.required],
      status: ['active'],
      returnDate: ['']
    });

    this.bookService.getBooks().subscribe(
      (data: any) => { this.books = data; },
      (err: any) => console.log(err)
    );

    this.memberService.getMembers().subscribe(
      (data: any) => { this.members = data; },
      (err: any) => console.log(err)
    );

    this.loanId = this.route.snapshot.paramMap.get('id');
    if (this.loanId) {
      this.isEditMode = true;
      this.loanService.getLoan(this.loanId).subscribe(
        (data: any) => {
          this.formLoan.patchValue({
            book: data.book?._id || data.book,
            member: data.member?._id || data.member,
            loanDate: data.loanDate ? data.loanDate.substring(0, 10) : today,
            dueDate: data.dueDate ? data.dueDate.substring(0, 10) : twoWeeks,
            status: data.status,
            returnDate: data.returnDate ? data.returnDate.substring(0, 10) : ''
          });
        },
        (err: any) => console.log(err)
      );
    }
  }

  submit(): void {
    if (this.formLoan.invalid) {
      this.formLoan.markAllAsTouched();
      return;
    }
    if (this.isEditMode) {
      this.loanService.updateLoan(this.loanId!, this.formLoan.value).subscribe(
        () => { this.router.navigate(['/loans']); },
        (err: any) => console.log(err)
      );
    } else {
      this.loanService.createLoan(this.formLoan.value).subscribe(
        () => { this.router.navigate(['/loans']); },
        (err: any) => console.log(err)
      );
    }
  }
}
