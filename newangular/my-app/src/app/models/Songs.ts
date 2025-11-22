
export class Song {
  id!: number;
  title!: string;
  releaseDate!: Date;
  albumId!: number;
  album?: Album;
  artistId!: number;
  artist?: Artist;
  // Optional artwork URL for UI cards
  albumArtUrl?: string;
}

export class Artist {
  id!: number;
  name!: string;
  songs?: Song[];
}

export class Album {
  id!: number;
  name!: string;
  movieName!: string;
  songs?: Song[];
}
