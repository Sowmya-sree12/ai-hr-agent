import json
from datetime import datetime
from typing import Dict

from db import get_db
from agents.ats_agent import ats_graph, DEFAULT_JOB_DESCRIPTIONS
from schemas import ResumeIngestRequest, ResumeIngestResponse


class ATSService:
    async def ingest_resume(self, payload: ResumeIngestRequest) -> ResumeIngestResponse:
        job_description = payload.job_description or DEFAULT_JOB_DESCRIPTIONS.get(payload.role.lower(), DEFAULT_JOB_DESCRIPTIONS["default"])
        state: Dict[str, object] = {
            "resume": payload.resume,
            "role": payload.role,
            "job_description": job_description,
        }

        result = ats_graph.invoke(state)
        parsed_skills = result.get("parsed_skills", [])
        experience_years = result.get("experience_years", 0)
        score = int(result.get("score", 0))
        status = "Selected" if score >= 80 else "Rejected"
        stage = "ATS"
        created_at = datetime.utcnow().isoformat()

        db = await get_db()
        try:
            cursor = await db.execute(
                "INSERT INTO candidates (name, email, role, resume, parsed_skills, experience_years, job_description, ats_score, status, stage, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                (
                    payload.name,
                    payload.email,
                    payload.role,
                    payload.resume,
                    json.dumps(parsed_skills),
                    experience_years,
                    job_description,
                    score,
                    status,
                    stage,
                    created_at,
                ),
            )
            await db.commit()
            candidate_id = cursor.lastrowid
        finally:
            await db.close()

        return ResumeIngestResponse(
            candidate_id=candidate_id,
            score=score,
            status=status,
            stage=stage,
        )
