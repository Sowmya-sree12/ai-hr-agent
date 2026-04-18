# HR AI Recruitment Agent

A Python-based HR recruitment system using FastAPI and a local LangGraph-style graph implementation.

## Run the app

1. Open a terminal in `hr-ai-agent`.
2. Install dependencies:

```bash
python -m pip install -r requirements.txt
```

3. Start the server:

```bash
uvicorn main:app --reload
```

4. Open the API docs at `http://127.0.0.1:8000/docs`.

## API Endpoints

- `POST /ats/ingest`
  - Request JSON: `name`, `email`, `role`, `resume`, optional `job_description`
- `GET /dashboard/candidates`
- `GET /interview/questions/{candidate_id}`
- `POST /interview/submit/{candidate_id}`
  - Request JSON: `answers` list
- `GET /hr/questions/{candidate_id}`
- `POST /hr/screening/{candidate_id}`
  - Request JSON: `availability`, `notice_period`, optional `graduation_year`, optional `additional_notes`
- `POST /schedule/{candidate_id}`
  - Request JSON: `availability`
- `POST /chatbot/query`
  - Request JSON: `query`
- `WebSocket /ws/chatbot`
  - Send JSON: `{ "query": "Show selected candidates" }`

## Example payloads

### Resume ingest

```json
{
  "name": "Aisha Patel",
  "email": "aisha@example.com",
  "role": "backend",
  "resume": "I have 2 years of experience building REST APIs in Python, SQL databases, and Docker.",
  "job_description": "Junior backend engineer with Python, REST API, SQL, and Docker experience."
}
```

### Interview submit

```json
{
  "answers": [
    "A REST API is an HTTP interface for services.",
    "SQL is relational while NoSQL is document or key-value based.",
    "I would inspect logs, reproduce the failure, and fix the endpoint logic."
  ]
}
```

### Chatbot query

```json
{
  "query": "Show selected candidates"
}
```
