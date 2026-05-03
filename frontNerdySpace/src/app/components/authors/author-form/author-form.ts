import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthorService } from '../../../services/author.service';

@Component({
  selector: 'app-author-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './author-form.html',
  styleUrl: './author-form.css',
})
export class AuthorForm implements OnInit {
  formAuthor!: FormGroup;
  isEditMode: boolean = false;
  authorId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authorService: AuthorService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.formAuthor = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      biography: ['']
    });

    this.authorId = this.route.snapshot.paramMap.get('id');
    if (this.authorId) {
      this.isEditMode = true;
      this.authorService.getAuthor(this.authorId).subscribe(
        (data: any) => {
          this.formAuthor.patchValue({
            name: data.name,
            email: data.email,
            biography: data.biography
          });
        },
        (err: any) => console.log(err)
      );
    }
  }

  submit(): void {
    if (this.formAuthor.invalid) {
      this.formAuthor.markAllAsTouched();
      return;
    }
    if (this.isEditMode) {
      this.authorService.updateAuthor(this.authorId!, this.formAuthor.value).subscribe(
        () => { this.router.navigate(['/authors']); },
        (err: any) => console.log(err)
      );
    } else {
      this.authorService.createAuthor(this.formAuthor.value).subscribe(
        () => { this.router.navigate(['/authors']); },
        (err: any) => console.log(err)
      );
    }
  }
}
