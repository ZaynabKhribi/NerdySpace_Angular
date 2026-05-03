export interface Book {
  _id?: string;
  title: string;
  author: string | any; // Could be populated author object
  isbn: string;
  publishedYear: number;
  genre: string;
  copiesAvailable: number;
}
