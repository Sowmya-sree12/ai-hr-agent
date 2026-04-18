from langgraph.graph import StateGraph

class ChatbotState(dict):
    pass


def parse_query(state):
    query = state.get("query", "").lower()
    if "selected" in query or "offer" in query:
        filter_value = "selected"
    elif "rejected" in query or "reject" in query:
        filter_value = "rejected"
    elif "scheduled" in query or "meeting" in query:
        filter_value = "scheduled"
    elif "all" in query or "candidates" in query or "show" in query:
        filter_value = "all"
    else:
        filter_value = "unknown"
    return {"filter": filter_value}


def answer_query(state):
    candidates = state.get("candidates", [])
    filter_value = state.get("filter", "unknown")

    if filter_value == "unknown":
        return {"answer": "I can answer questions about candidates, selected status, rejected candidates, or scheduled interviews only."}

    if filter_value == "all":
        if not candidates:
            return {"answer": "No candidates are available in the database."}
        summary = [f"{c['name']} ({c['role']}): {c.get('status', 'pending')}" for c in candidates]
        return {"answer": "All candidates:\n" + '\n'.join(summary)}

    if filter_value in {"selected", "rejected"}:
        filtered = [c for c in candidates if (c.get("status") or "").lower() == filter_value]
        if not filtered:
            return {"answer": f"No {filter_value} candidates found."}
        summary = [f"{c['name']} ({c['role']}) - score {c.get('ats_score', 'N/A')}" for c in filtered]
        return {"answer": f"{filter_value.title()} candidates:\n" + '\n'.join(summary)}

    if filter_value == "scheduled":
        filtered = [c for c in candidates if (c.get("stage") or "").lower() == "scheduling"]
        if not filtered:
            return {"answer": "No candidates have a scheduled interview yet."}
        summary = [f"{c['name']} ({c['role']})" for c in filtered]
        return {"answer": "Scheduled candidates:\n" + '\n'.join(summary)}

    return {"answer": "I could not interpret that query precisely. Please ask for selected, rejected, scheduled, or all candidates."}


builder = StateGraph(ChatbotState)
builder.add_node("parse_query", parse_query)
builder.add_node("answer_query", answer_query)

builder.set_entry_point("parse_query")
builder.add_edge("parse_query", "answer_query")

chatbot_graph = builder.compile()
