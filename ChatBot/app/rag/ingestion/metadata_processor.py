from langchain_core.documents import Document


def enrich_metadata(
    documents: list[Document]
) -> list[Document]:
    """
    Extract:
    - category
    - doc_name
    - source_link

    from document source path and content.
    """

    for doc in documents:

        path = doc.metadata["source"]

        parts = (
            path.replace("\\", "/")
            .split("/")
        )

        category = parts[-2]
        doc_name = parts[-1]

        text = doc.page_content

        source_link = None

        if text.startswith("SOURCE:"):

            first_line, rest = text.split(
                "\n",
                1
            )

            source_link = (
                first_line
                .replace("SOURCE:", "")
                .strip()
            )

            doc.page_content = rest.strip()

        doc.metadata = {
            "category": category,
            "doc_name": doc_name,
            "source_link": source_link,
        }

    return documents