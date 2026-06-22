from langchain_core.prompts import (
    ChatPromptTemplate,
)
from langchain_core.output_parsers import StrOutputParser

from app.rag.retrieval.query_expander import (
    get_llm,
)

prompt = ChatPromptTemplate.from_template(
    """
You are evaluating a RAG answer.

Question:
{question}

Answer:
{answer}

Return YES if:
- answer is relevant
- answer is useful
- answer is not empty

Return NO if:
- answer says information not found
- answer is irrelevant
- answer is vague

Return only:
yes
no
"""
)


def grade_answer(
    question: str,
    answer: str,
):

    llm = get_llm()

    chain = (
        prompt
        | llm
        | StrOutputParser()
    )

    response = chain.invoke(
        {
            "question": question,
            "answer": answer,
        }
    )

    # Normalize response
    response_str = response.strip().lower()

    # Temporary debug logs
    print("[RAW LLM OUTPUT]")
    print(response_str)

    if "yes" in response_str:
        return "yes"
    return "no"