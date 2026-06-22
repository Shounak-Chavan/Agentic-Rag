from functools import lru_cache

from pydantic_settings import (
    BaseSettings,
    SettingsConfigDict,
)


class Settings(BaseSettings):

    # Qdrant

    QDRANT_HOST: str = "localhost"
    QDRANT_PORT: int = 6333
    QDRANT_COLLECTION: str = "kumbh_rag_semantic"

    # Models

    EMBEDDING_MODEL: str = (
        "sentence-transformers/all-MiniLM-L6-v2"
    )

    RERANK_MODEL: str = (
        "cross-encoder/ms-marco-MiniLM-L-6-v2"
    )

    GROQ_API_KEY: str

    GROQ_MODEL: str = (
        "qwen/qwen3-32b"
    )

    # Dataset

    DATASET_PATH: str = (
        "dataset/kumbh_rag_dataset"
    )

    CHUNKS_FILE: str = (
        "data/filtered_chunks.pkl"
    )

    # Chunking
    CHUNK_SIZE: int = 1000

    CHUNK_OVERLAP: int = 200

    MIN_CHUNK_LENGTH: int = 120

    SEMANTIC_BREAKPOINT_PERCENTILE: int = 85

    # Retrieval
    
    DENSE_K: int = 10

    BM25_K: int = 6

    RERANK_TOP_K: int = 5

    # Agentic RAG
    
    MAX_RETRIEVAL_RETRIES: int = 2

    MAX_REFLECTION_RETRIES: int = 2

    # Pydantic Settings

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


@lru_cache
def get_settings():
    return Settings()


settings = get_settings()
