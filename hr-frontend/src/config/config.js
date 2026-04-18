export const API_BASE_URL = 'http://127.0.0.1:8000'

export const API_ENDPOINTS = {
  INGEST_RESUME: `${API_BASE_URL}/ats/ingest`,
  GET_CANDIDATES: `${API_BASE_URL}/dashboard/candidates`,
  GET_INTERVIEW_QUESTIONS: (candidateId) => `${API_BASE_URL}/interview/questions/${candidateId}`,
  SUBMIT_INTERVIEW: (candidateId) => `${API_BASE_URL}/interview/submit/${candidateId}`,
  GET_HR_QUESTIONS: (candidateId) => `${API_BASE_URL}/hr/questions/${candidateId}`,
  SUBMIT_HR_SCREENING: (candidateId) => `${API_BASE_URL}/hr/screening/${candidateId}`,
  SCHEDULE_INTERVIEW: (candidateId) => `${API_BASE_URL}/schedule/${candidateId}`,
  CHATBOT_QUERY: `${API_BASE_URL}/chatbot/query`,
}
