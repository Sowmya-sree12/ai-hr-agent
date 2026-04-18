from datetime import datetime

from db import get_db
from agents.scheduling_agent import scheduling_graph
from schemas import ScheduleRequest, ScheduleResponse


class SchedulingService:
    async def schedule_interview(self, candidate_id: int, payload: ScheduleRequest) -> ScheduleResponse:
        db = await get_db()
        try:
            cursor = await db.execute(
                "SELECT meeting_link, email_sent FROM schedule_log WHERE candidate_id = ?", (candidate_id,)
            )
            existing = await cursor.fetchone()
            if existing is not None:
                status = "Already scheduled" if existing["email_sent"] else "Scheduled without email"
                return ScheduleResponse(candidate_id=candidate_id, meeting_link=existing["meeting_link"], email_status=status)

            state = {"availability": payload.availability, "candidate_id": candidate_id}
            result = scheduling_graph.invoke(state)
            meeting_link = result.get("meeting_link", "https://meet.fake/unknown")
            email_status = result.get("email_status", "Email simulated")
            created_at = datetime.utcnow().isoformat()

            await db.execute(
                "INSERT INTO schedule_log (candidate_id, availability, meeting_link, email_sent, created_at) VALUES (?, ?, ?, ?, ?)",
                (candidate_id, payload.availability, meeting_link, 1, created_at),
            )
            await db.execute(
                "INSERT OR IGNORE INTO email_log (candidate_id, recipient, subject, body, sent_at, status) VALUES (?, ?, ?, ?, ?, ?)",
                (
                    candidate_id,
                    f"candidate+{candidate_id}@example.com",
                    "Interview Invitation",
                    f"Your interview is scheduled at {payload.availability}. Join: {meeting_link}",
                    created_at,
                    email_status,
                ),
            )
            await db.execute("UPDATE candidates SET stage = ? WHERE id = ?", ("Scheduling", candidate_id))
            await db.commit()
        finally:
            await db.close()

        return ScheduleResponse(candidate_id=candidate_id, meeting_link=meeting_link, email_status=email_status)
