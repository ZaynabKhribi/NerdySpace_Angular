import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CategoryService } from '../../../services/category.service';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './category-form.html',
  styleUrl: './category-form.css',
})
export class CategoryForm implements OnInit {
  formCategory!: FormGroup;
  isEditMode: boolean = false;
  categoryId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.formCategory = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      color: ['#7b2d42'],
    });

    this.categoryId = this.route.snapshot.paramMap.get('id');
    if (this.categoryId) {
      this.isEditMode = true;
      this.categoryService.getCategory(this.categoryId).subscribe(
        (data: any) => {
          this.formCategory.patchValue({
            name: data.name,
            description: data.description,
            color: data.color || '#7b2d42',
          });
        },
        (err: any) => console.log(err)
      );
    }
  }

  submit(): void {
    if (this.formCategory.invalid) {
      this.formCategory.markAllAsTouched();
      return;
    }
    if (this.isEditMode) {
      this.categoryService.updateCategory(this.categoryId!, this.formCategory.value).subscribe(
        () => { this.router.navigate(['/categories']); },
        (err: any) => console.log(err)
      );
    } else {
      this.categoryService.createCategory(this.formCategory.value).subscribe(
        () => { this.router.navigate(['/categories']); },
        (err: any) => console.log(err)
      );
    }
  }
}
