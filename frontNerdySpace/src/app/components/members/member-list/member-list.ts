import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MemberService } from '../../../services/member.service';

@Component({
  selector: 'app-member-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './member-list.html',
  styleUrl: './member-list.css',
})
export class MemberList implements OnInit {
  members: any[] = [];
  filteredMembers: any[] = [];
  searchTerm: string = '';
  loading: boolean = false;

constructor(
    private memberService: MemberService,
    private cdr: ChangeDetectorRef
  ) {}
  ngOnInit(): void {
    this.loadMembers();
  }

  loadMembers(): void {
    this.loading = true;
    this.memberService.getMembers().subscribe({
      next: (data) => {
        this.members = data;
        this.filteredMembers = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error:', err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  filterMembers(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredMembers = this.members.filter(member =>
      (member.firstName + ' ' + member.lastName).toLowerCase().includes(term) ||
      member.email.toLowerCase().includes(term)
    );
  }

  deleteMember(member: any): void {
    if (confirm('Are you sure you want to delete this member?')) {
      this.memberService.deleteMember(member._id).subscribe(
        () => {
          const index = this.members.indexOf(member);
          if (index !== -1) this.members.splice(index, 1);
          this.filterMembers();
        },
        err => console.log(err)
      );
    }
  }
}
