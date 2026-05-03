import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BookService } from '../../../services/book.service';
import { AuthorService } from '../../../services/author.service';

@Component({
  selector: 'app-book-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './book-form.html',
  styleUrl: './book-form.css',
})
export class BookForm implements OnInit {
  formBook!: FormGroup;
  isEditMode: boolean = false;
  bookId: string | null = null;
  authors: any[] = [];

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private authorService: AuthorService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.formBook = this.fb.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
      isbn: ['', Validators.required],
      publishedDate: ['', Validators.required],
      category: ['', Validators.required],
      description: [''],
      totalCopies: [1, [Validators.required, Validators.min(1)]],
      availableCopies: [1, [Validators.required, Validators.min(0)]]
    });

    this.authorService.getAuthors().subscribe(
      (data: any) => { this.authors = data; },
      (err: any) => console.log(err)
    );

    this.bookId = this.route.snapshot.paramMap.get('id');
    if (this.bookId) {
      this.isEditMode = true;
      this.bookService.getBook(this.bookId).subscribe(
        (data: any) => {
          this.formBook.patchValue({
            title: data.title,
            author: data.author?._id || data.author,
            isbn: data.isbn,
            publishedDate: data.publishedDate ? data.publishedDate.substring(0, 10) : '',
            category: data.category,
            description: data.description,
            totalCopies: data.totalCopies,
            availableCopies: data.availableCopies
          });
        },
        (err: any) => console.log(err)
      );
    }
  }

  submit(): void {
    if (this.formBook.invalid) {
      this.formBook.markAllAsTouched();
      return;
    }
    if (this.isEditMode) {
      this.bookService.updateBook(this.bookId!, this.formBook.value).subscribe(
        () => { this.router.navigate(['/books']); },
        (err: any) => console.log(err)
      );
    } else {
      this.bookService.createBook(this.formBook.value).subscribe(
        () => { this.router.navigate(['/books']); },
        (err: any) => console.log(err)
      );
    }
  }
}
