import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BookService } from '../../../services/book.service';
import { AuthorService } from '../../../services/author.service';
import { CategoryService } from '../../../services/category.service';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './book-form.html',
  styleUrl: './book-form.css',
})
export class BookForm implements OnInit {
  formBook!: FormGroup;
  isEditMode: boolean = false;
  bookId: string | null = null;
  authors: any[] = [];
  categories: any[] = [];

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private authorService: AuthorService,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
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
      (data: any) => { this.authors = data; this.cdr.detectChanges(); },
      (err: any) => console.log(err)
    );

    this.categoryService.getCategories().subscribe(
      (data: any) => { this.categories = data; this.cdr.detectChanges(); },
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
            category: data.category?._id || data.category,
            description: data.description,
            totalCopies: data.totalCopies,
            availableCopies: data.availableCopies
          });
          this.cdr.detectChanges();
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

