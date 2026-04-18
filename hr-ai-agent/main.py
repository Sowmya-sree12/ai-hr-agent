from typing import List

from fastapi import FastAPI, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.openapi.docs import get_swagger_ui_html, get_redoc_html
from fastapi.openapi.utils import get_openapi
from fastapi.middleware.cors import CORSMiddleware

from db import get_db, init_db
from schemas import (
    CandidateOverview,
    ChatbotQueryRequest,
    ChatbotQueryResponse,
    HRQuestionResponse,
    HRScreeningRequest,
    HRScreeningResponse,
    InterviewQuestionResponse,
    InterviewResultResponse,
    InterviewSubmitRequest,
    ResumeIngestRequest,
    ResumeIngestResponse,
    ScheduleRequest,
    ScheduleResponse,
)
from services.ats_service import ATSService
from services.chatbot_service import ChatbotService
from services.hr_service import HRService
from services.interview_service import InterviewService
from services.scheduling_service import SchedulingService

app = FastAPI(title="HR AI Recruitment Agent", openapi_url=None)

# Enable CORS for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:3002",
        "http://localhost:3003",
        "http://localhost:5173",  # Vite default port
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
        "http://127.0.0.1:3002",
        "http://127.0.0.1:3003",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Custom OpenAPI endpoint
custom_openapi_schema = {
    "openapi": "3.0.2",
    "info": {"title": "HR AI Recruitment Agent", "version": "1.0.0"},
    "paths": {
        "/dashboard/candidates": {
            "get": {
                "summary": "Get Dashboard Candidates",
                "operationId": "get_dashboard_candidates",
                "responses": {"200": {"description": "Successful Response"}},
            }
        },
        "/ats/ingest": {
            "post": {
                "summary": "Ingest Resume",
                "operationId": "ingest_resume",
                "requestBody": {"required": True, "content": {"application/json": {}}},
                "responses": {"200": {"description": "Successful Response"}},
            }
        },
        "/interview/questions/{candidate_id}": {
            "get": {
                "summary": "Get Interview Questions",
                "operationId": "get_interview_questions",
                "parameters": [{"name": "candidate_id", "in": "path", "required": True}],
                "responses": {"200": {"description": "Successful Response"}},
            }
        },
        "/interview/submit/{candidate_id}": {
            "post": {
                "summary": "Submit Interview Answers",
                "operationId": "submit_interview_answers",
                "parameters": [{"name": "candidate_id", "in": "path", "required": True}],
                "requestBody": {"required": True, "content": {"application/json": {}}},
                "responses": {"200": {"description": "Successful Response"}},
            }
        },
        "/hr/questions/{candidate_id}": {
            "get": {
                "summary": "Get HR Questions",
                "operationId": "get_hr_questions",
                "parameters": [{"name": "candidate_id", "in": "path", "required": True}],
                "responses": {"200": {"description": "Successful Response"}},
            }
        },
        "/hr/screening/{candidate_id}": {
            "post": {
                "summary": "Submit HR Screening",
                "operationId": "submit_hr_screening",
                "parameters": [{"name": "candidate_id", "in": "path", "required": True}],
                "requestBody": {"required": True, "content": {"application/json": {}}},
                "responses": {"200": {"description": "Successful Response"}},
            }
        },
        "/schedule/{candidate_id}": {
            "post": {
                "summary": "Schedule Interview",
                "operationId": "schedule_interview",
                "parameters": [{"name": "candidate_id", "in": "path", "required": True}],
                "requestBody": {"required": True, "content": {"application/json": {}}},
                "responses": {"200": {"description": "Successful Response"}},
            }
        },
        "/chatbot/query": {
            "post": {
                "summary": "Chatbot Query",
                "operationId": "chatbot_query",
                "requestBody": {"required": True, "content": {"application/json": {}}},
                "responses": {"200": {"description": "Successful Response"}},
            }
        },
    },
}

@app.get("/openapi.json", include_in_schema=False)
async def get_open_api_schema():
    return custom_openapi_schema

@app.get("/docs", include_in_schema=False)
async def get_swagger_documentation():
    return get_swagger_ui_html(openapi_url="/openapi.json", title="HR AI Agent - Swagger UI")

@app.get("/redoc", include_in_schema=False)
async def get_redoc_documentation():
    return get_redoc_html(openapi_url="/openapi.json", title="HR AI Agent - ReDoc")

ats_service = ATSService()
interview_service = InterviewService()
hr_service = HRService()
scheduling_service = SchedulingService()
chatbot_service = ChatbotService()


@app.on_event("startup")
async def startup_event():
    try:
        await init_db()
    except Exception as e:
        print(f"Database initialization error: {e}")
        raise


@app.post("/ats/ingest", response_model=ResumeIngestResponse)
async def ingest_resume(payload: ResumeIngestRequest):
    try:
        return await ats_service.ingest_resume(payload)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc))


@app.get("/dashboard/candidates", response_model=List[CandidateOverview])
async def get_dashboard_candidates():
    db = await get_db()
    try:
        cursor = await db.execute(
            "SELECT id, name, email, role, ats_score, status, stage FROM candidates ORDER BY id"
        )
        rows = await cursor.fetchall()
        return [CandidateOverview(**dict(row)) for row in rows]
    finally:
        await db.close()


@app.get("/interview/questions/{candidate_id}", response_model=InterviewQuestionResponse)
async def get_interview_questions(candidate_id: int):
    try:
        return await interview_service.generate_questions(candidate_id)
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc))


@app.post("/interview/submit/{candidate_id}", response_model=InterviewResultResponse)
async def submit_interview_answers(candidate_id: int, payload: InterviewSubmitRequest):
    try:
        return await interview_service.submit_answers(candidate_id, payload)
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc))


@app.get("/hr/questions/{candidate_id}", response_model=HRQuestionResponse)
async def get_hr_questions(candidate_id: int):
    try:
        return await hr_service.generate_questions(candidate_id)
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc))


@app.post("/hr/screening/{candidate_id}", response_model=HRScreeningResponse)
async def submit_hr_screening(candidate_id: int, payload: HRScreeningRequest):
    try:
        return await hr_service.save_screening(candidate_id, payload)
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc))


@app.post("/schedule/{candidate_id}", response_model=ScheduleResponse)
async def schedule_interview(candidate_id: int, payload: ScheduleRequest):
    try:
        return await scheduling_service.schedule_interview(candidate_id, payload)
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc))


@app.post("/chatbot/query", response_model=ChatbotQueryResponse)
async def chatbot_query(payload: ChatbotQueryRequest):
    return await chatbot_service.answer_query(payload.query)


@app.websocket("/ws/chatbot")
async def websocket_chatbot(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            data = await websocket.receive_json()
            query = data.get("query", "")
            response = await chatbot_service.answer_query(query)
            await websocket.send_json({"query": query, "answer": response.answer})
    except WebSocketDisconnect:
        return
