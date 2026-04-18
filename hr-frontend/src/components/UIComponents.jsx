export function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  )
}

export function ErrorMessage({ message }) {
  return (
    <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-4 text-red-300">
      {message}
    </div>
  )
}

export function SuccessMessage({ message }) {
  return (
    <div className="bg-green-900/30 border border-green-500/50 rounded-lg p-4 text-green-300">
      {message}
    </div>
  )
}

export function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="card group hover:border-indigo-500/50">
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-lg bg-indigo-500/20 group-hover:bg-indigo-500/40 transition-colors">
          <Icon className="w-6 h-6 text-indigo-400" />
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-2">{title}</h3>
          <p className="text-slate-400">{description}</p>
        </div>
      </div>
    </div>
  )
}
