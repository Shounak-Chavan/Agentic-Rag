from langchain_core.messages import AIMessage

from app.rag.agents.react_agent import react_answer


def react_node(state):
    print("\n" + "=" * 60)
    print("[NODE] REACT NODE")
    print("=" * 60)

    retry_count = state.get("retry_count", 0)
    print(f"[RETRY COUNT BEFORE] {retry_count}")

    if state.get("grade") == "no" and retry_count < 1:
        retry_count += 1
        print("[RETRYING REACT AGENT]")

    print(f"[RETRY COUNT AFTER] {retry_count}")

    question = next(
        msg.content
        for msg in reversed(state["messages"])
        if msg.type == "human"
    )

    recent_messages = state["messages"][-8:]

    print(f"\nQuestion: {question}")

    from app.core.trace import clear_tools_called, get_tools_called, add_step
    clear_tools_called()

    answer = react_answer(
        question=question,
        history=recent_messages[:-1],
    )

    if not get_tools_called():
        add_step("Answered directly without tools")

    print("\n[REACT ANSWER GENERATED]")

    return {
        "messages": [
            AIMessage(content=answer)
        ],
        "retry_count": retry_count,
    }