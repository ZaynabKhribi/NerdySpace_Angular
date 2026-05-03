import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthorService } from '../../../services/author.service';

@Component({
  selector: 'app-author-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './author-list.html',
  styleUrl: './author-list.css',
})
export class AuthorList implements OnInit {
  authors: any[] = [];
  filteredAuthors: any[] = [];
  searchTerm: string = '';
  loading: boolean = false;

constructor(
    private authorService: AuthorService,
    private cdr: ChangeDetectorRef
  ) {}
  ngOnInit(): void {
    this.loadAuthors();
  }

   loadAuthors(): void {
    this.loading = true;
    this.authorService.getAuthors().subscribe(
      (data: any) => {
        this.authors = data;
        this.filteredAuthors = data;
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

  filterAuthors(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredAuthors = this.authors.filter(author =>
      author.name.toLowerCase().includes(term) ||
      (author.email && author.email.toLowerCase().includes(term))
    );
  }

  deleteAuthor(author: any): void {
    if (confirm('Are you sure you want to delete this author?')) {
      this.authorService.deleteAuthor(author._id).subscribe(
        () => {
          const index = this.authors.indexOf(author);
          if (index !== -1) this.authors.splice(index, 1);
          this.filterAuthors();
        },
        (err: any) => console.log(err)
      );
    }
  }
}
