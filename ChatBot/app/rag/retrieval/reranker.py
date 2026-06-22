from functools import lru_cache

from sentence_transformers import CrossEncoder

from app.core.config import settings


@lru_cache
def get_reranker():
    """
    Load CrossEncoder once.
    """
    return CrossEncoder(
        settings.RERANK_MODEL
    )


def rerank_docs(
    query: str,
    docs: list,
    top_k: int = 10
):
    """
    Re-rank retrieved documents using CrossEncoder.
    """

    print("\n[STEP 3] CrossEncoder Reranking")

    if not docs:
        return []

    reranker = get_reranker()

    pairs = [
        (query, doc.page_content)
        for doc in docs
    ]

    scores = reranker.predict(pairs)

    ranked_docs = sorted(
        zip(docs, scores),
        key=lambda x: x[1],
        reverse=True
    )

    return [
        doc
        for doc, _
        in ranked_docs[:top_k]
    ]