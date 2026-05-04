export interface Loan {
  _id?: string;
  book: string | any;
  member: string | any; 
  loanDate: string | Date;
  dueDate: string | Date;
  returnDate?: string | Date;
  status: 'active' | 'returned' | 'overdue';
}
