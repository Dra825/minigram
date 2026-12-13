// Datos que devuelve el feed del backend
export interface Post {
  id: number;
  caption: string | null;
  image_filename: string;
  username: string;
}
