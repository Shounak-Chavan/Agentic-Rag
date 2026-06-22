import pickle
from functools import lru_cache

from langchain_community.retrievers import BM25Retriever
from langchain_classic.retrievers import EnsembleRetriever

from app.core.config import settings
from app.rag.retrieval.qdrant_store import get_vector_store
from app.rag.retrieval.reranker import rerank_docs


@lru_cache
def load_bm25():

    with open(settings.CHUNKS_FILE, "rb") as f:
        docs = pickle.load(f)

    bm25 = BM25Retriever.from_documents(docs)
    bm25.k = settings.BM25_K

    return bm25


@lru_cache
def get_dense_retriever():

    vector_store = get_vector_store()

    return vector_store.as_retriever(
        search_kwargs={
            "k": settings.DENSE_K
        }
    )


@lru_cache
def get_hybrid_retriever():

    return EnsembleRetriever(
        retrievers=[
            get_dense_retriever(),
            load_bm25()
        ],
        weights=[0.6, 0.4]
    )


def remove_duplicates(docs):

    unique_docs = {}

    for doc in docs:
        unique_docs[doc.page_content] = doc

    return list(unique_docs.values())


def retrieve(query: str):
    from app.core.trace import add_step

    print("\n[STEP 2] Hybrid Retrieval")

    retriever = get_hybrid_retriever()

    docs = retriever.invoke(query)

    print(f"Retrieved {len(docs)} docs")
    add_step(f"Retrieved {len(docs)} documents")

    docs = remove_duplicates(docs)

    print(f"After Deduplication: {len(docs)} docs")
    add_step(f"Deduplicated to {len(docs)} documents")

    docs = rerank_docs(
        query=query,
        docs=docs,
        top_k=settings.RERANK_TOP_K
    )

    print(f"After Reranking: {len(docs)} docs")
    add_step(f"Reranked to top {len(docs)} documents")

    return docs