from pathlib import Path

from langchain_community.document_loaders import (
    DirectoryLoader,
    TextLoader,
)
from app.core.config import settings
from langchain_core.documents import Document


PROJECT_ROOT = Path(__file__).resolve().parents[3]

DATASET_PATH = (
    PROJECT_ROOT
    / settings.DATASET_PATH
)


def load_documents() -> list[Document]:

    loader = DirectoryLoader(
        path=str(DATASET_PATH),
        glob="**/*.txt",
        loader_cls=TextLoader,
        loader_kwargs={
            "encoding": "utf-8"
        },
        show_progress=True,
    )

    documents = loader.load()

    print(
        f"✅ Loaded {len(documents)} documents"
    )

    return documents