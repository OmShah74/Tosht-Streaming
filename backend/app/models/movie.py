from sqlalchemy import Column, Integer, String, Float, ARRAY
from app.db.session import Base

class Movie(Base):
    __tablename__ = "movies"

    id = Column(Integer, primary_key=True, index=True)
    imdb_id = Column(String, unique=True, index=True)
    title = Column(String)
    year = Column(Integer)
    genres = Column(ARRAY(String))
    directors = Column(ARRAY(String))
    actors = Column(ARRAY(String))
    runtime_minutes = Column(Integer)
    imdb_rating = Column(Float)
    imdb_votes = Column(Integer)
    poster_url = Column(String)
    plot = Column(String)