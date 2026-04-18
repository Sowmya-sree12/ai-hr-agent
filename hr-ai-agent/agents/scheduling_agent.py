from langgraph.graph import StateGraph
from urllib.parse import quote_plus

class SchedulingState(dict):
    pass


def create_meeting_link(state):
    availability = state.get("availability", "unspecified")
    candidate_id = state.get("candidate_id", "0")
    link = f"https://meet.fake/{quote_plus(str(candidate_id))}/{quote_plus(availability)}"
    return {"meeting_link": link}


def send_email(state):
    meeting_link = state.get("meeting_link")
    candidate_id = state.get("candidate_id")
    message = f"Simulated email: candidate {candidate_id} scheduled at {meeting_link}."
    print(message)
    return {"email_status": "Sent (simulated)"}


builder = StateGraph(SchedulingState)
builder.add_node("create_meeting_link", create_meeting_link)
builder.add_node("send_email", send_email)

builder.set_entry_point("create_meeting_link")
builder.add_edge("create_meeting_link", "send_email")

scheduling_graph = builder.compile()
