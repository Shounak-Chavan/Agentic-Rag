
from qdrant_client.models import (
    Distance,
    VectorParams,
)

from app.core.config import settings

from app.rag.ingestion.document_loader import (
    load_documents,
)

from app.rag.ingestion.metadata_processor import (
    enrich_metadata,
)

from app.rag.ingestion.chunking import (
    semantic_chunk_documents,
    recursive_split_documents,
    filter_chunks,
)

from app.rag.retrieval.qdrant_store import (
    get_qdrant_client,
    get_vector_store,
)


from pathlib import Path
import pickle


def save_chunks(chunks):

    chunks_path = Path(
        settings.CHUNKS_FILE
    )

    chunks_path.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    with open(
        chunks_path,
        "wb"
    ) as f:

        pickle.dump(
            chunks,
            f
        )

    print(
        f"✅ Saved {len(chunks)} chunks"
    )


def create_collection():

    client = get_qdrant_client()

    if client.collection_exists(
        settings.QDRANT_COLLECTION
    ):

        client.delete_collection(
            settings.QDRANT_COLLECTION
        )

        print(
            "🗑️ Old collection deleted"
        )

    client.create_collection(
        collection_name=
        settings.QDRANT_COLLECTION,

        vectors_config=
        VectorParams(
            size=384,
            distance=
            Distance.COSINE
        )
    )

    print(
        "✅ Collection created"
    )


def upload_chunks(chunks):

    vector_store = get_vector_store()

    vector_store.add_documents(
        chunks
    )

    print(
        f"✅ Uploaded {len(chunks)} chunks"
    )


def build_vector_db():

    documents = load_documents()

    documents = enrich_metadata(
        documents
    )

    chunks = (
        semantic_chunk_documents(
            documents
        )
    )

    chunks = (
        recursive_split_documents(
            chunks
        )
    )

    chunks = filter_chunks(
        chunks
    )

    save_chunks(chunks)

    create_collection()

    upload_chunks(chunks)

    print(
        "🎉 Vector DB Build Complete"
    )


if __name__ == "__main__":

    build_vector_db()