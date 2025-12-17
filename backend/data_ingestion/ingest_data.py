import pandas as pd
from sqlalchemy import create_engine
import os
from dotenv import load_dotenv
import requests

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")
TMDB_API_KEY = os.getenv("TMDB_API_KEY")

engine = create_engine(DATABASE_URL)

def get_poster_url(imdb_id):
    url = f"https://api.themoviedb.org/3/find/{imdb_id}?api_key={TMDB_API_KEY}&external_source=imdb_id"
    response = requests.get(url)
    data = response.json()
    if data['movie_results']:
        poster_path = data['movie_results'][0].get('poster_path')
        if poster_path:
            return f"https://image.tmdb.org/t/p/w500{poster_path}"
    return None


# This is the corrected version
title_basics = pd.read_csv('data/title.basics.tsv', sep='\t', low_memory=False)
title_ratings = pd.read_csv('data/title.ratings.tsv', sep='\t')

# Filter for movies
movies = title_basics[title_basics['titleType'] == 'movie']

# Merge with ratings
movies = pd.merge(movies, title_ratings, on='tconst')

# Select relevant columns and rename
movies = movies[['tconst', 'primaryTitle', 'startYear', 'genres', 'runtimeMinutes', 'averageRating', 'numVotes']]
movies.columns = ['imdb_id', 'title', 'year', 'genres', 'runtime_minutes', 'imdb_rating', 'imdb_votes']

# Data cleaning
movies['year'] = pd.to_numeric(movies['year'], errors='coerce')
movies['runtime_minutes'] = pd.to_numeric(movies['runtime_minutes'], errors='coerce')
movies.dropna(subset=['year', 'runtime_minutes'], inplace=True)
movies['year'] = movies['year'].astype(int)
movies['runtime_minutes'] = movies['runtime_minutes'].astype(int)
movies['genres'] = movies['genres'].str.split(',')

# Fetch poster URLs
movies['poster_url'] = movies['imdb_id'].apply(get_poster_url)

# Ingest into database
movies.to_sql('movies', engine, if_exists='replace', index=False)

print("Data ingestion complete.")