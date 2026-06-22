from langchain_core.documents import Document

from langchain_huggingface import (
    HuggingFaceEmbeddings,
)

from langchain_experimental.text_splitter import (
    SemanticChunker,
)

from langchain_text_splitters import (
    RecursiveCharacterTextSplitter,
)
from app.rag.retrieval.qdrant_store import (
    get_embeddings
)

from app.core.config import settings


def semantic_chunk_documents(
    documents: list[Document]
) -> list[Document]:

    chunker = SemanticChunker(
        embeddings=get_embeddings(),
        breakpoint_threshold_type="percentile",
        breakpoint_threshold_amount=85,
    )

    chunks = chunker.split_documents(
        documents
    )

    print(
        f"✅ Semantic Chunks: {len(chunks)}"
    )

    return chunks


def recursive_split_documents(
    documents: list[Document]
) -> list[Document]:

    splitter = (
        RecursiveCharacterTextSplitter(
            chunk_size=1000,
            chunk_overlap=200,
            separators=[
                "\n\n",
                "\n",
                "। ",
                ". ",
                " ",
                "",
            ],
        )
    )

    final_chunks = []

    for chunk in documents:

        if len(chunk.page_content) > 1000:

            sub_chunks = (
                splitter.split_documents(
                    [chunk]
                )
            )

            final_chunks.extend(
                sub_chunks
            )

        else:
            final_chunks.append(
                chunk
            )

    print(
        f"✅ Recursive Chunks: {len(final_chunks)}"
    )

    return final_chunks


def filter_chunks(
    documents: list[Document]
) -> list[Document]:

    filtered = [
        doc
        for doc in documents
        if len(
            doc.page_content.strip()
        ) > 120
    ]

    print(
        f"✅ Filtered Chunks: {len(filtered)}"
    )

    return filtered