export interface BookApiResponse {
  id: number;
  title: string;
  isbn: string;     
  pageCount: number;
  authors: string[];   
}

export interface BookCardProps {
  title: string;
  authors: string[];
  coverImage: Blob;    
}

export interface GoogleBooksVolume {
  volumeInfo?: {
    imageLinks?: {
      thumbnail?: string;
    };
  };
}