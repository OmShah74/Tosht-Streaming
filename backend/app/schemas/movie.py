from pydantic import BaseModel
from typing import List, Optional

class MovieBase(BaseModel):
    imdb_id: str
    title: str
    year: int
    genres: List[str]
    directors: List[str]
    actors: List[str]
    runtime_minutes: Optional[int] = None
    imdb_rating: Optional[float] = None
    imdb_votes: Optional[int] = None
    poster_url: Optional[str] = None
    plot: Optional[str] = None

class MovieCreate(MovieBase):
    pass

class Movie(MovieBase):
    id: int

    class Config:
        from_attributes = True