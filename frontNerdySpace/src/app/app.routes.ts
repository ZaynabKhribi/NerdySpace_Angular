import { Routes } from '@angular/router';
import { BookList } from './components/books/book-list/book-list';
import { BookForm } from './components/books/book-form/book-form';
import { BookDetail } from './components/books/book-detail/book-detail';
import { AuthorList } from './components/authors/author-list/author-list';
import { AuthorForm } from './components/authors/author-form/author-form';
import { MemberList } from './components/members/member-list/member-list';
import { MemberForm } from './components/members/member-form/member-form';
import { LoanList } from './components/loans/loan-list/loan-list';
import { LoanForm } from './components/loans/loan-form/loan-form';
import { CategoryList } from './components/categories/category-list/category-list';
import { CategoryForm } from './components/categories/category-form/category-form';

export const routes: Routes = [
  { path: '', redirectTo: 'books', pathMatch: 'full' },

  // Books
  { path: 'books', component: BookList },
  { path: 'books/new', component: BookForm },
  { path: 'books/edit/:id', component: BookForm },
  { path: 'books/:id', component: BookDetail },

  // Authors
  { path: 'authors', component: AuthorList },
  { path: 'authors/new', component: AuthorForm },
  { path: 'authors/edit/:id', component: AuthorForm },

  // Members
  { path: 'members', component: MemberList },
  { path: 'members/new', component: MemberForm },
  { path: 'members/edit/:id', component: MemberForm },

  // Loans
  { path: 'loans', component: LoanList },
  { path: 'loans/new', component: LoanForm },
  { path: 'loans/edit/:id', component: LoanForm },

  // Categories
  { path: 'categories', component: CategoryList },
  { path: 'categories/new', component: CategoryForm },
  { path: 'categories/edit/:id', component: CategoryForm },

  { path: '**', redirectTo: 'books' }
];
