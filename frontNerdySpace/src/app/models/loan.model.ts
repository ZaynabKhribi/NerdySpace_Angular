export interface Loan {
  _id?: string;
  book: string | any; // Book ID or populated Book object
  member: string | any; // Member ID or populated Member object
  loanDate: string | Date;
  dueDate: string | Date;
  returnDate?: string | Date;
  status: 'active' | 'returned' | 'overdue';
}
