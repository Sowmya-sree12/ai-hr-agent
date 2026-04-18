from typing import List

from db import get_db
from agents.chatbot_agent import chatbot_graph
from schemas import ChatbotQueryResponse


class ChatbotService:
    async def _fetch_candidates(self) -> List[dict]:
        db = await get_db()
        try:
            cursor = await db.execute("SELECT id, name, status, stage, ats_score, role FROM candidates ORDER BY id")
            rows = await cursor.fetchall()
            return [dict(row) for row in rows]
        finally:
            await db.close()

    async def answer_query(self, query: str) -> ChatbotQueryResponse:
        candidates = await self._fetch_candidates()
        state = {"query": query, "candidates": candidates}
        result = chatbot_graph.invoke(state)
        answer = result.get("answer", "I can only answer questions about candidates stored in the system.")
        return ChatbotQueryResponse(query=query, answer=answer)
