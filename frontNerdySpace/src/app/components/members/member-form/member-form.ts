import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MemberService } from '../../../services/member.service';

@Component({
  selector: 'app-member-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './member-form.html',
  styleUrl: './member-form.css',
})
export class MemberForm implements OnInit {
  formMember!: FormGroup;
  isEditMode: boolean = false;
  memberId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private memberService: MemberService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const today = new Date().toISOString().substring(0, 10);
    this.formMember = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['',[Validators.pattern(/^[0-9]{10,15}$/)]],
      membershipDate: [today]
    });

    this.memberId = this.route.snapshot.paramMap.get('id');
    if (this.memberId) {
      this.isEditMode = true;
      this.memberService.getMember(this.memberId).subscribe(
        (data: any) => {
          this.formMember.patchValue({
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            phone: data.phone,
            membershipDate: data.membershipDate ? data.membershipDate.substring(0, 10) : today
          });
        },
        (err: any) => console.log(err)
      );
    }
  }

  submit(): void {
    if (this.formMember.invalid) {
      this.formMember.markAllAsTouched();
      return;
    }
    if (this.isEditMode) {
      this.memberService.updateMember(this.memberId!, this.formMember.value).subscribe(
        () => { this.router.navigate(['/members']); },
        (err: any) => console.log(err)
      );
    } else {
      this.memberService.createMember(this.formMember.value).subscribe(
        () => { this.router.navigate(['/members']); },
        (err: any) => console.log(err)
      );
    }
  }
}
