# app/services/chat_service.py

from langchain_core.messages import (
    HumanMessage,
)

from app.rag.graph.workflow import (
    graph,
)
from app.core.trace import (
    init_trace,
    get_steps,
)


def chat(
    session_id: str,
    message: str,
):

    try:
        init_trace()

        config = {
            "configurable": {
                "thread_id": session_id
            }
        }

        result = graph.invoke(
            {
                "messages": [
                    HumanMessage(
                        content=message
                    )
                ]
            },
            config=config,
        )

        answer = (
            result["messages"][-1]
            .content
        )
        return answer, get_steps()

    except Exception as e:

        print(
            f"\nCHAT ERROR: {e}"
        )

        return "AI service is temporarily unavailable. Please try again.", []
