from langchain_core.tools import tool

from app.rag.chains.rag_chain import generate_answer
from app.core.trace import record_tool_call


@tool
def rag_search(query: str) -> str:
    """Search Kumbh knowledge base."""

    record_tool_call("rag_search")
    print("\n[RAG SEARCH TOOL]")
    print(f"query: {query}")

    answer = generate_answer(
        question=query,
        history="",
    )

    print("output preview:")
    print(str(answer)[:500])

    return answer