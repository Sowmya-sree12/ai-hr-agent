from datetime import datetime

from db import get_db
from agents.hr_screening_agent import hr_screening_graph
from schemas import HRQuestionResponse, HRScreeningRequest, HRScreeningResponse


class HRService:
    async def _get_candidate_resume(self, candidate_id: int) -> str:
        db = await get_db()
        try:
            cursor = await db.execute("SELECT resume FROM candidates WHERE id = ?", (candidate_id,))
            row = await cursor.fetchone()
            if row is None:
                raise ValueError(f"Candidate {candidate_id} not found")
            return row["resume"]
        finally:
            await db.close()

    async def generate_questions(self, candidate_id: int) -> HRQuestionResponse:
        resume = await self._get_candidate_resume(candidate_id)
        state = {"resume": resume}
        result = hr_screening_graph.invoke(state)
        questions = result.get("questions", [])
        return HRQuestionResponse(candidate_id=candidate_id, questions=questions)

    async def save_screening(self, candidate_id: int, payload: HRScreeningRequest) -> HRScreeningResponse:
        created_at = datetime.utcnow().isoformat()
        db = await get_db()
        try:
            await db.execute(
                "INSERT INTO hr_screenings (candidate_id, availability, notice_period, graduation_year, additional_notes, created_at) VALUES (?, ?, ?, ?, ?, ?)",
                (
                    candidate_id,
                    payload.availability,
                    payload.notice_period,
                    payload.graduation_year,
                    payload.additional_notes or "",
                    created_at,
                ),
            )
            await db.execute("UPDATE candidates SET stage = ? WHERE id = ?", ("HR Screening", candidate_id))
            await db.commit()
        finally:
            await db.close()

        return HRScreeningResponse(candidate_id=candidate_id, stage="HR Screening", saved=True)
