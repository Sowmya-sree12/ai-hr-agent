from typing import List, Optional, Annotated
from pydantic import BaseModel, Field


class ResumeIngestRequest(BaseModel):
    name: Annotated[str, Field(min_length=1)]
    email: Annotated[str, Field(min_length=5)]
    role: Annotated[str, Field(min_length=3)]
    resume: Annotated[str, Field(min_length=20)]
    job_description: Optional[str] = None


class ResumeIngestResponse(BaseModel):
    candidate_id: int
    score: int
    status: str
    stage: str


class InterviewQuestionResponse(BaseModel):
    candidate_id: int
    questions: List[str]


class InterviewSubmitRequest(BaseModel):
    answers: Annotated[List[str], Field(min_items=1)]


class InterviewResultResponse(BaseModel):
    candidate_id: int
    score: int
    reasoning: str
    stage: str


class HRQuestionResponse(BaseModel):
    candidate_id: int
    questions: List[str]


class HRScreeningRequest(BaseModel):
    availability: Annotated[str, Field(min_length=1)]
    notice_period: Annotated[str, Field(min_length=1)]
    graduation_year: Optional[int] = None
    additional_notes: Optional[str] = None


class HRScreeningResponse(BaseModel):
    candidate_id: int
    stage: str
    saved: bool


class ScheduleRequest(BaseModel):
    availability: Annotated[str, Field(min_length=1)]


class ScheduleResponse(BaseModel):
    candidate_id: int
    meeting_link: str
    email_status: str


class ChatbotQueryRequest(BaseModel):
    query: Annotated[str, Field(min_length=1)]


class ChatbotQueryResponse(BaseModel):
    query: str
    answer: str


class CandidateOverview(BaseModel):
    id: int
    name: str
    email: str
    role: str
    ats_score: Optional[int]
    status: Optional[str]
    stage: Optional[str]
