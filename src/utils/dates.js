export function daysUntilNext(dateStr, frequencyDays) {
  if (!dateStr || !frequencyDays) return null
  const last = new Date(dateStr)
  const now = new Date()
  const next = new Date(last)
  next.setDate(next.getDate() + frequencyDays)
  const diffMs = next - now
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24))
}

export function formatDate(dateStr) {
  if (!dateStr) return '—'
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function todayISO() {
  return new Date().toISOString().split('T')[0]
}

export function relativeDays(days) {
  if (days === null || days === undefined) return '—'
  if (days === 0) return 'Today'
  if (days === 1) return 'Tomorrow'
  if (days === -1) return 'Yesterday'
  if (days < 0) return `${Math.abs(days)} days ago`
  return `In ${days} days`
}

export function careStatus(days) {
  if (days === null || days === undefined) return 'unknown'
  if (days <= 0) return 'overdue'
  if (days <= 2) return 'soon'
  return 'ok'
}
