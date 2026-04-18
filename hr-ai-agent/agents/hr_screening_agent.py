from langgraph.graph import StateGraph

class HRScreeningState(dict):
    pass


def extract_context(state):
    resume = state.get("resume", "").lower()
    return {"resume_summary": resume[:200]}


def generate_questions(state):
    questions = [
        "What is your current availability for interviews?",
        "What is your notice period or earliest start date?",
        "What is your graduation year or expected graduation date?",
        "Do you have any constraints or scheduling preferences?",
    ]
    return {"questions": questions}


builder = StateGraph(HRScreeningState)
builder.add_node("extract_context", extract_context)
builder.add_node("generate_questions", generate_questions)

builder.set_entry_point("extract_context")
builder.add_edge("extract_context", "generate_questions")

hr_screening_graph = builder.compile()
