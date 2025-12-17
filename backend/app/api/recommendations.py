from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app import schemas
from app.db.session import get_db
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import linear_kernel

router = APIRouter()

@router.get("/{movie_id}", response_model=List[schemas.Movie])
def get_recommendations(movie_id: int, db: Session = Depends(get_db)):
    # In a real-world scenario, you would have a more sophisticated recommendation engine.
    # This is a simplified content-based recommendation using TF-IDF on genres.
    
    all_movies = db.query(schemas.Movie).all()
    
    if not any(movie.id == movie_id for movie in all_movies):
        return []

    tfidf = TfidfVectorizer(stop_words='english')
    
    # For simplicity, we are joining genres into a string.
    for movie in all_movies:
        if not movie.genres:
            movie.genres = []

    tfidf_matrix = tfidf.fit_transform([ " ".join(movie.genres) for movie in all_movies])
    
    cosine_sim = linear_kernel(tfidf_matrix, tfidf_matrix)
    
    idx = [i for i, movie in enumerate(all_movies) if movie.id == movie_id][0]
    
    sim_scores = list(enumerate(cosine_sim[idx]))
    sim_scores = sorted(sim_scores, key=lambda x: x[1], reverse=True)
    sim_scores = sim_scores[1:11]
    
    movie_indices = [i[0] for i in sim_scores]
    
    return [all_movies[i] for i in movie_indices]