from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import MemorySaver
from langgraph.types import RetryPolicy

from app.rag.graph.state import GraphState
from app.rag.nodes.answer_grader_node import answer_grader_node
from app.rag.nodes.react_node import react_node


builder = StateGraph(GraphState)


builder.add_node(
    "react",
    react_node,
    retry_policy=RetryPolicy(max_attempts=3),
)

builder.add_node(
    "answer_grader",
    answer_grader_node,
    retry_policy=RetryPolicy(max_attempts=3),
)


builder.add_edge(
    START,
    "react",
)

builder.add_edge(
    "react",
    "answer_grader",
)


def grade_decision(state):
    grade = state["grade"]
    retry_count = state.get("retry_count", 0)

    if grade == "yes":
        return "yes"

    if retry_count < 1:
        print("[RETRYING REACT AGENT]")
        from app.core.trace import add_step
        add_step("Retry triggered")
        return "retry"

    print("[MAX RETRIES REACHED]")
    return "end"


builder.add_conditional_edges(
    "answer_grader",
    grade_decision,
    {
        "yes": END,
        "retry": "react",
        "end": END,
    },
)


memory = MemorySaver()

graph = builder.compile(checkpointer=memory)