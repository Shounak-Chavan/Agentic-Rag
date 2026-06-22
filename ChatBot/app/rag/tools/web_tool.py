from langchain_community.tools import DuckDuckGoSearchRun
from langchain_core.tools import tool
from app.core.trace import record_tool_call, add_step


duckduckgo = DuckDuckGoSearchRun()


@tool
def web_search(query: str) -> str:
    """Search the web for current information."""

    record_tool_call("web_search")
    print("\n[WEB SEARCH TOOL]")
    print(f"query: {query}")

    result = duckduckgo.invoke(query)
    add_step("Retrieved web results")

    print("output preview:")
    print(str(result)[:500])

    return result