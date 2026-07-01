// Modelo de dominio de la aplicacion (desacoplado de la forma cruda de TMDB).

export interface Movie {
  id: number;
  title: string;
  posterUrl: string | null;
  backdropUrl: string | null;
  synopsis: string;
  rating: number;
  voteCount: number;
  releaseDate: string;
  releaseYear: string;
  genreIds: number[];
  price: number;
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  photoUrl: string | null;
}

export interface Genre {
  id: number;
  name: string;
}

export interface MovieDetail extends Movie {
  genres: Genre[];
  runtime: number | null;
  tagline: string | null;
  status: string;
  cast: CastMember[];
}
