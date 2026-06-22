from fastapi import (
    APIRouter,
)

from app.schemas.chat_schema import (
    ChatRequest,
    ChatResponse,
)

from app.services.chat_service import (
    chat,
)


router = APIRouter(
    prefix="/chat",
    tags=[
        "Chat"
    ],
)


@router.post(
    "",
    response_model=ChatResponse,
)
def chat_endpoint(
    request: ChatRequest,
):

    answer, steps = chat(
        session_id=request.session_id,
        message=request.message,
    )


    return {
        "answer": answer,
        "steps": steps
    }