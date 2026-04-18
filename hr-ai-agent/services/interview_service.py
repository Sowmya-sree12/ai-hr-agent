from datetime import datetime

from db import get_db
from agents.interview_agent import interview_graph
from schemas import InterviewQuestionResponse, InterviewResultResponse, InterviewSubmitRequest


class InterviewService:
    async def _get_candidate_role(self, candidate_id: int) -> str:
        db = await get_db()
        try:
            cursor = await db.execute("SELECT role FROM candidates WHERE id = ?", (candidate_id,))
            row = await cursor.fetchone()
            if row is None:
                raise ValueError(f"Candidate {candidate_id} not found")
            return row["role"]
        finally:
            await db.close()

    async def generate_questions(self, candidate_id: int) -> InterviewQuestionResponse:
        role = await self._get_candidate_role(candidate_id)
        state = {"role": role}
        result = interview_graph.invoke(state)
        questions = result.get("questions", [])
        return InterviewQuestionResponse(candidate_id=candidate_id, questions=questions)

    async def submit_answers(self, candidate_id: int, payload: InterviewSubmitRequest) -> InterviewResultResponse:
        role = await self._get_candidate_role(candidate_id)
        state = {"role": role, "answers": payload.answers}
        result = interview_graph.invoke(state)
        score = int(result.get("score", 0))
        reasoning = result.get("reasoning", "No reasoning available.")
        created_at = datetime.utcnow().isoformat()

        db = await get_db()
        try:
            await db.executemany(
                "INSERT INTO interview_sessions (candidate_id, question, answer, score, reasoning, round_name, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
                [
                    (
                        candidate_id,
                        question,
                        payload.answers[idx] if idx < len(payload.answers) else "",
                        score,
                        reasoning,
                        "technical",
                        created_at,
                    )
                    for idx, question in enumerate(result.get("questions", []))
                ],
            )
            await db.commit()
        finally:
            await db.close()

        return InterviewResultResponse(
            candidate_id=candidate_id,
            score=score,
            reasoning=reasoning,
            stage="Technical Interview",
        )
