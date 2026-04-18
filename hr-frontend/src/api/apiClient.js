import axios from 'axios'
import { API_ENDPOINTS } from '../config/config'

const apiClient = axios.create({
  timeout: 30000, // Increased from 10s to 30s for file processing
  headers: {
    'Content-Type': 'application/json',
  },
})

// API service functions
export const api = {
  // Resume/ATS endpoints
  ingestResume: (data) => apiClient.post(API_ENDPOINTS.INGEST_RESUME, data),
  getCandidates: () => apiClient.get(API_ENDPOINTS.GET_CANDIDATES),

  // Interview endpoints
  getInterviewQuestions: (candidateId) =>
    apiClient.get(API_ENDPOINTS.GET_INTERVIEW_QUESTIONS(candidateId)),
  submitInterviewAnswers: (candidateId, data) =>
    apiClient.post(API_ENDPOINTS.SUBMIT_INTERVIEW(candidateId), data),

  // HR Screening endpoints
  getHRQuestions: (candidateId) =>
    apiClient.get(API_ENDPOINTS.GET_HR_QUESTIONS(candidateId)),
  submitHRScreening: (candidateId, data) =>
    apiClient.post(API_ENDPOINTS.SUBMIT_HR_SCREENING(candidateId), data),

  // Scheduling endpoints
  scheduleInterview: (candidateId, data) =>
    apiClient.post(API_ENDPOINTS.SCHEDULE_INTERVIEW(candidateId), data),

  // Chatbot endpoint
  sendChatbotQuery: (query) =>
    apiClient.post(API_ENDPOINTS.CHATBOT_QUERY, { query }),
}

export default apiClient
