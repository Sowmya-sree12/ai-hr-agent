from langgraph.graph import StateGraph

JUNIOR_QUESTIONS = {
    "backend": [
        "Explain what a REST API is and how it is used.",
        "What is the difference between SQL and NoSQL databases?",
        "Describe a simple workflow for debugging a failing backend endpoint.",
    ],
    "frontend": [
        "What is the DOM and how does JavaScript interact with it?",
        "How would you explain responsive design?",
        "What is the role of a component in React?",
    ],
    "data": [
        "What is ETL and why is it important for data engineering?",
        "Describe a scenario where SQL is a better fit than Python for analysis.",
        "What does data validation mean in a data pipeline?",
    ],
}

class InterviewState(dict):
    pass


def generate_questions(state):
    role = state.get("role", "backend").lower()
    questions = JUNIOR_QUESTIONS.get(role, JUNIOR_QUESTIONS["backend"])
    return {"questions": questions}


def evaluate_answers(state):
    answers = state.get("answers", [])
    keywords = ["api", "database", "sql", "python", "javascript", "react", "debug", "query", "etl", "data"]
    score = 0
    positives = 0

    for answer in answers:
        answer_lower = answer.lower()
        match_count = sum(1 for keyword in keywords if keyword in answer_lower)
        if match_count > 0:
            positives += 1
            score += min(30, match_count * 10)

    score = min(100, score + (10 if positives > 0 else 0))
    reasoning = (
        f"Evaluated {len(answers)} answer(s). "
        f"Found keywords in {positives} responses and produced a score of {score}."
    )
    return {"score": score, "reasoning": reasoning, "questions": state.get("questions", [])}


builder = StateGraph(InterviewState)
builder.add_node("generate_questions", generate_questions)
builder.add_node("evaluate_answers", evaluate_answers)

builder.set_entry_point("generate_questions")
builder.add_edge("generate_questions", "evaluate_answers")

interview_graph = builder.compile()
