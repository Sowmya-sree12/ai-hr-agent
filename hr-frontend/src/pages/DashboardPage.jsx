import { useState, useEffect } from 'react'
import { Users, TrendingUp, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react'
import { api } from '../api/apiClient'
import { LoadingSpinner, ErrorMessage } from '../components/UIComponents'

export default function DashboardPage() {
  const [candidates, setCandidates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchCandidates()
  }, [])

  const fetchCandidates = async () => {
    setLoading(true)
    try {
      const response = await api.getCandidates()
      setCandidates(response.data)
      setError('')
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to fetch candidates')
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    return status === 'Selected'
      ? 'text-green-400 bg-green-500/10'
      : 'text-red-400 bg-red-500/10'
  }

  const getStageColor = (stage) => {
    const colors = {
      'ATS': 'bg-indigo-500/20 text-indigo-300',
      'Technical Interview': 'bg-blue-500/20 text-blue-300',
      'HR Screening': 'bg-purple-500/20 text-purple-300',
      'Scheduling': 'bg-green-500/20 text-green-300',
    }
    return colors[stage] || 'bg-slate-500/20 text-slate-300'
  }

  const filteredCandidates = candidates.filter(candidate => {
    if (filter === 'all') return true
    if (filter === 'selected') return candidate.status === 'Selected'
    if (filter === 'rejected') return candidate.status === 'Rejected'
    return true
  })

  const stats = {
    total: candidates.length,
    selected: candidates.filter(c => c.status === 'Selected').length,
    rejected: candidates.filter(c => c.status === 'Rejected').length,
    avgScore: candidates.length > 0
      ? Math.round(candidates.reduce((sum, c) => sum + (c.ats_score || 0), 0) / candidates.length)
      : 0
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-2 gradient-text">Recruitment Dashboard</h1>
            <p className="text-slate-300">Real-time candidate pipeline and analytics</p>
          </div>
          <button
            onClick={fetchCandidates}
            disabled={loading}
            className="btn-secondary p-3 disabled:opacity-50"
            title="Refresh candidates"
          >
            <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Total Candidates</p>
                <p className="text-3xl font-bold text-white">{stats.total}</p>
              </div>
              <Users className="w-12 h-12 text-indigo-500 opacity-20" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Selected</p>
                <p className="text-3xl font-bold text-green-400">{stats.selected}</p>
              </div>
              <CheckCircle className="w-12 h-12 text-green-500 opacity-20" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Rejected</p>
                <p className="text-3xl font-bold text-red-400">{stats.rejected}</p>
              </div>
              <AlertCircle className="w-12 h-12 text-red-500 opacity-20" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Avg Score</p>
                <p className="text-3xl font-bold text-purple-400">{stats.avgScore}</p>
              </div>
              <TrendingUp className="w-12 h-12 text-purple-500 opacity-20" />
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && <ErrorMessage message={error} />}

        {/* Filter Buttons */}
        <div className="mb-8 flex gap-3 flex-wrap">
          {['all', 'selected', 'rejected'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === f
                  ? 'bg-indigo-500 text-white'
                  : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Candidates Table */}
        <div className="card overflow-x-auto">
          {loading ? (
            <div className="py-12 text-center">
              <LoadingSpinner />
              <p className="mt-4 text-slate-300">Loading candidates...</p>
            </div>
          ) : filteredCandidates.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-slate-400 text-lg">No candidates found</p>
              <p className="text-slate-500 text-sm mt-2">Start by uploading a resume</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/50">
                  <th className="text-left py-4 px-4 text-sm font-semibold text-slate-300">Name</th>
                  <th className="text-left py-4 px-4 text-sm font-semibold text-slate-300">Email</th>
                  <th className="text-left py-4 px-4 text-sm font-semibold text-slate-300">Position</th>
                  <th className="text-left py-4 px-4 text-sm font-semibold text-slate-300">Score</th>
                  <th className="text-left py-4 px-4 text-sm font-semibold text-slate-300">Status</th>
                  <th className="text-left py-4 px-4 text-sm font-semibold text-slate-300">Stage</th>
                </tr>
              </thead>
              <tbody>
                {filteredCandidates.map((candidate, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-slate-700/30 hover:bg-slate-700/20 transition-colors"
                  >
                    <td className="py-4 px-4 font-medium">{candidate.name}</td>
                    <td className="py-4 px-4 text-slate-400 text-sm">{candidate.email}</td>
                    <td className="py-4 px-4 text-slate-400 capitalize">{candidate.role}</td>
                    <td className="py-4 px-4">
                      <span className="font-semibold">
                        {candidate.ats_score ? `${candidate.ats_score}/100` : 'N/A'}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(candidate.status)}`}>
                        {candidate.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStageColor(candidate.stage)}`}>
                        {candidate.stage}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Summary Stats */}
        {candidates.length > 0 && (
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="card text-center">
              <p className="text-slate-400 mb-2">Selection Rate</p>
              <p className="text-3xl font-bold text-green-400">
                {Math.round((stats.selected / stats.total) * 100)}%
              </p>
            </div>
            <div className="card text-center">
              <p className="text-slate-400 mb-2">Rejection Rate</p>
              <p className="text-3xl font-bold text-red-400">
                {Math.round((stats.rejected / stats.total) * 100)}%
              </p>
            </div>
            <div className="card text-center">
              <p className="text-slate-400 mb-2">Highest Score</p>
              <p className="text-3xl font-bold text-indigo-400">
                {Math.max(...candidates.map(c => c.ats_score || 0))}/100
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
