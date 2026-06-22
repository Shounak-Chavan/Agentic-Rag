from app.rag.agents.answer_grader import grade_answer


def answer_grader_node(state):
    print("\n" + "=" * 60)
    print("[NODE] ANSWER GRADER NODE")
    print("=" * 60)

    # Extract the most recent HumanMessage as the question
    question = next(
        msg.content
        for msg in reversed(state["messages"])
        if msg.type == "human"
    )

    # Extract the most recent AIMessage as the answer
    answer = next(
        msg.content
        for msg in reversed(state["messages"])
        if msg.type == "ai"
    )

    print("[GRADER QUESTION]")
    print(question)

    print("[GRADER ANSWER]")
    print(answer[:300])

    grade = grade_answer(
        question,
        answer,
    )

    from app.core.trace import add_step
    if grade == "yes":
        add_step("Grader result YES")
    elif grade == "no":
        add_step("Grader result NO")

    print(f"[GRADER RESULT] {grade.upper()}")
    print(f"[RETRY COUNT] {state.get('retry_count', 0)}")

    return {
        "grade": grade,
    }