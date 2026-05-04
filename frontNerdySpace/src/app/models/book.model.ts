export interface Book {
  _id?: string;
  title: string;
  author: string | any;
  isbn: string;
  publishedYear: number;
  genre: string;
  copiesAvailable: number;
}
