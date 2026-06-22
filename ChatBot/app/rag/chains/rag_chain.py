from langchain_core.prompts import (
    ChatPromptTemplate,
)

from langchain_core.runnables import (
    RunnableLambda,
)

from langchain_core.output_parsers import (
    StrOutputParser,
)

from app.rag.retrieval.query_expander import (
    expand_query,
    get_llm,
)

from app.rag.retrieval.hybrid_retriever import (
    retrieve,
)


ANSWER_PROMPT = ChatPromptTemplate.from_template(
    """
You are an assistant answering questions about Nashik Kumbh Mela.

Use ONLY the provided context.

Guidelines:
- Do not hallucinate.
- If answer is not present in context say:
  "I could not find this information in the documents."
- Keep answer concise.
- Mention source category when relevant.

Conversation History:
{history}

Context:
{context}

Current Question:
{question}

Answer:
"""
)


def build_context(inputs):

    question = inputs["question"]

    print("\n[STEP 1] Query Expansion")

    expanded_query = expand_query(
        question
    )

    print("\n[STEP 2] Retrieval")

    docs = retrieve(
        expanded_query
    )

    print(
        f"\n[STEP 3] Retrieved {len(docs)} Docs"
    )

    return format_docs(
        docs
    )


def format_docs(docs):

    return "\n\n".join(
        (
            f"[Category: {doc.metadata.get('category', 'Unknown')}]\n"
            f"[Document: {doc.metadata.get('doc_name', 'Unknown')}]\n\n"
            f"{doc.page_content}"
        )
        for doc in docs
    )


rag_chain = (
    {
        "context": RunnableLambda(
            build_context
        ),
        "question": lambda x: x[
            "question"
        ],
        "history": lambda x: x[
            "history"
        ],
    }
    | ANSWER_PROMPT
    | get_llm()
    | StrOutputParser()
)


def generate_answer(
    question: str,
    history: str,
) -> str:

    return rag_chain.invoke(
        {
            "question": question,
            "history": history,
        }
    )