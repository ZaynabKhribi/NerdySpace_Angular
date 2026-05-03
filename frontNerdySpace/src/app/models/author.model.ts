export interface Author {
  _id?: string;
  firstName: string;
  lastName: string;
  biography?: string;
  dateOfBirth?: string | Date;
}
