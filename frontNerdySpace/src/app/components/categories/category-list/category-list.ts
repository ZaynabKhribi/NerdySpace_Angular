import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../../services/category.service';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './category-list.html',
  styleUrl: './category-list.css',
})
export class CategoryList implements OnInit {
  categories: any[] = [];
  filteredCategories: any[] = [];
  searchTerm: string = '';
  loading: boolean = false;

  constructor(
    private categoryService: CategoryService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.loading = true;
    this.categoryService.getCategories().subscribe(
      (data: any) => {
        this.categories = data;
        this.filteredCategories = data;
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

  filterCategories(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredCategories = this.categories.filter(cat =>
      cat.name.toLowerCase().includes(term) ||
      (cat.description && cat.description.toLowerCase().includes(term))
    );
  }

  deleteCategory(category: any): void {
    if (confirm(`Are you sure you want to delete "${category.name}"?`)) {
      this.categoryService.deleteCategory(category._id).subscribe(
        () => {
          const index = this.categories.indexOf(category);
          if (index !== -1) this.categories.splice(index, 1);
          this.filterCategories();
          this.cdr.detectChanges();
        },
        (err: any) => console.log(err)
      );
    }
  }
}
