from langgraph.graph import StateGraph
import re

DEFAULT_JOB_DESCRIPTIONS = {
    "backend": "A junior backend engineer should know Python, REST APIs, databases, SQL, version control, and containerization.",
    "frontend": "A junior frontend engineer should know HTML, CSS, JavaScript, React, and basic UX principles.",
    "data": "A junior data engineer should know Python, SQL, ETL, data pipelines, and basic cloud concepts.",
    "default": "A junior developer should know Python, communication skills, teamwork, and basic software engineering concepts.",
}

ROLE_KEYWORDS = {
    "backend": ["python", "api", "sql", "rest", "database", "docker", "git"],
    "frontend": ["javascript", "html", "css", "react", "ui", "ux", "web"],
    "data": ["python", "sql", "etl", "data", "pandas", "spark", "analytics"],
}

class ATSState(dict):
    pass


def parse_resume(state):
    resume = state["resume"].lower()
    skills = []
    for keyword in ["python", "java", "sql", "docker", "kubernetes", "rest", "api", "javascript", "react", "git", "linux", "pandas", "numpy"]:
        if keyword in resume:
            skills.append(keyword)

    experience_years = 0
    match = re.search(r"(\d+)\+?\s*years?", resume)
    if match:
        experience_years = int(match.group(1))

    return {"parsed_skills": skills, "experience_years": experience_years}


def match_keywords(state):
    role = state.get("role", "default").lower()
    job_description = state.get("job_description", DEFAULT_JOB_DESCRIPTIONS["default"]).lower()
    parsed_skills = state.get("parsed_skills", [])

    base_keywords = ROLE_KEYWORDS.get(role, ROLE_KEYWORDS["backend"])
    md_keywords = set(base_keywords + re.findall(r"\w+", job_description))
    matched = [keyword for keyword in parsed_skills if keyword in md_keywords]

    return {"keyword_match_count": len(set(matched)), "matched_keywords": matched}


def score_resume(state):
    score = 40
    score += min(40, state.get("keyword_match_count", 0) * 12)
    score += min(20, state.get("experience_years", 0) * 4)
    resume = state.get("resume", "").lower()
    role = state.get("role", "").lower()
    if role and role in resume:
        score += 5
    score = max(0, min(100, int(score)))
    return {"score": score}


def decide_status(state):
    score = state.get("score", 0)
    status = "Selected" if score >= 80 else "Rejected"
    return {"status": status}


builder = StateGraph(ATSState)
builder.add_node("parse_resume", parse_resume)
builder.add_node("match_keywords", match_keywords)
builder.add_node("score_resume", score_resume)
builder.add_node("decide_status", decide_status)

builder.set_entry_point("parse_resume")
builder.add_edge("parse_resume", "match_keywords")
builder.add_edge("match_keywords", "score_resume")
builder.add_edge("score_resume", "decide_status")

ats_graph = builder.compile()
