export function getRecoveryMeta(score) {
  if (typeof score !== 'number') {
    return {
      badge: '⚪ No data',
      textClass: 'text-text-muted',
      borderColor: 'rgba(113, 113, 122, 0.45)',
      chartStart: '#71717a',
      chartEnd: '#3f3f46',
    }
  }

  if (score >= 67) {
    return {
      badge: '🟢 Primed',
      textClass: 'text-accent-green',
      borderColor: 'rgba(0, 255, 135, 0.55)',
      chartStart: '#00ff87',
      chartEnd: '#15d67a',
    }
  }

  if (score >= 34) {
    return {
      badge: '🟡 Moderate',
      textClass: 'text-accent-amber',
      borderColor: 'rgba(255, 184, 0, 0.55)',
      chartStart: '#ffb800',
      chartEnd: '#ff9d00',
    }
  }

  return {
    badge: '🔴 Rest',
    textClass: 'text-accent-red',
    borderColor: 'rgba(255, 71, 87, 0.55)',
    chartStart: '#ff4757',
    chartEnd: '#d93649',
  }
}
