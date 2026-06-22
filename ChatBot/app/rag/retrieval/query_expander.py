from functools import lru_cache

from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

from app.core.config import settings



@lru_cache
def get_llm():
    return ChatGroq(
        model=settings.GROQ_MODEL,
        api_key=settings.GROQ_API_KEY,
        temperature=0.2
    )


QUERY_EXPANSION_PROMPT = ChatPromptTemplate.from_template(
"""
You are a search query optimizer for a RAG system about Nashik Kumbh Mela.

Rewrite the user's question so that it is clearer and contains useful keywords
for retrieving relevant documents.

Return ONLY the improved query.

User Question:
{question}

Improved Query:
"""
)


def expand_query(question: str) -> str:
    from app.core.trace import add_step

    print("Original Query:", question)

    chain = (
        QUERY_EXPANSION_PROMPT
        | get_llm()
        | StrOutputParser()
    )

    improved_query = chain.invoke(
        {"question": question}
    )

    print("Improved Query:", improved_query)
    add_step("Query expanded")

    return improved_query.strip().replace('"', "")