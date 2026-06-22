from functools import lru_cache

from qdrant_client import QdrantClient
from langchain_qdrant import QdrantVectorStore
from langchain_huggingface import HuggingFaceEmbeddings

from app.core.config import settings


@lru_cache
def get_embeddings():

    print("Loading embedding model...")

    return HuggingFaceEmbeddings(
        model_name=settings.EMBEDDING_MODEL,
        model_kwargs={"device": "cpu"},
        encode_kwargs={
            "normalize_embeddings": True
        }
    )

@lru_cache
def get_qdrant_client():
    """
    Create Qdrant client once.
    """
    return QdrantClient(
        host=settings.QDRANT_HOST,
        port=settings.QDRANT_PORT,
    )


@lru_cache
def get_vector_store():
    """
    Return LangChain Qdrant Vector Store.
    Used later by retrievers.
    """
    return QdrantVectorStore(
        client=get_qdrant_client(),
        collection_name=settings.QDRANT_COLLECTION,
        embedding=get_embeddings(),
    )