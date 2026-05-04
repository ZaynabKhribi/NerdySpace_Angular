import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BookService } from '../../../services/book.service';

@Component({
  selector: 'app-book-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList implements OnInit {
  books: any[] = [];
  filteredBooks: any[] = [];
  searchTerm: string = '';
  loading: boolean = false;

constructor(
    private bookService: BookService,
    private cdr: ChangeDetectorRef
  ) {}
  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
  this.loading = true;
  this.bookService.getBooks().subscribe(
    (data: any) => {
      console.log('DATA RECEIVED:', data);
      console.log('IS ARRAY:', Array.isArray(data));
      this.books = data;
      this.filteredBooks = [...data];
      this.loading = false;
      this.cdr.detectChanges();
    },
    (err: any) => {
      console.log(err);
      this.loading = false;
    }
  );
}

  filterBooks(): void {
  const term = this.searchTerm.toLowerCase();

  this.filteredBooks = this.books.filter(book =>
    (book.title?.toLowerCase().includes(term)) ||

    (book.category?.name?.toLowerCase().includes(term)) ||

    (book.author?.name?.toLowerCase().includes(term))
  );
}

  deleteBook(book: any): void {
    if (confirm('Are you sure you want to delete this book?')) {
      this.bookService.deleteBook(book._id).subscribe(
        () => {
          const index = this.books.indexOf(book);
          if (index !== -1) this.books.splice(index, 1);
          this.filterBooks();
        },
        (err: any) => console.log(err)
      );
    }
  }
  onImageError(event: any): void {
  
  event.target.src = 'https://placehold.co/200x300?text=No+Cover';
}
}
