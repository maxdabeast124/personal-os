import { format } from 'date-fns'

const BOOLEAN_KEYS = ['lift', 'mma', 'protein_150g', 'fiber', 'meditation']
const NUMERIC_KEYS = ['study_blocks', 'water_oz']

const KEY_ALIASES = {
  date: ['date'],
  id: ['id'],
  notes: ['notes', 'note'],
  completion_pct: ['completion_pct', 'completion', 'completionpercentage'],
  lift: ['lift', 'workout'],
  mma: ['mma'],
  protein_150g: ['protein150g', 'protein_150g', 'protein'],
  fiber: ['fiber'],
  meditation: ['meditation', 'meditate'],
  study_blocks: ['studyblocks', 'study_blocks', 'study'],
  water_oz: ['wateroz', 'water_oz', 'water'],
}

function normalizeKey(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

function findColumnForLogicalKey(rowKeys, logicalKey) {
  const aliases = KEY_ALIASES[logicalKey] ?? [logicalKey]
  const aliasSet = new Set(aliases.map(normalizeKey))

  for (const rowKey of rowKeys) {
    const normalizedRowKey = normalizeKey(rowKey)
    if (aliasSet.has(normalizedRowKey)) {
      return rowKey
    }
  }

  return logicalKey
}

export function buildChecklistMapping(sampleRow = {}) {
  const keys = Object.keys(sampleRow || {})
  const logicalKeys = [
    'id',
    'date',
    'lift',
    'mma',
    'protein_150g',
    'fiber',
    'meditation',
    'study_blocks',
    'water_oz',
    'completion_pct',
    'notes',
  ]

  return logicalKeys.reduce((acc, logicalKey) => {
    acc[logicalKey] = findColumnForLogicalKey(keys, logicalKey)
    return acc
  }, {})
}

function asBoolean(value) {
  if (typeof value === 'boolean') {
    return value
  }

  if (typeof value === 'number') {
    return value > 0
  }

  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase()
    return ['true', '1', 'yes', 'y', 'done', 'complete', 'completed'].includes(normalized)
  }

  return false
}

function asNumber(value) {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

export function computeCompletion(data) {
  const boolCompleted = BOOLEAN_KEYS.reduce((sum, key) => sum + (asBoolean(data[key]) ? 1 : 0), 0)
  const studyDone = asNumber(data.study_blocks) >= 2 ? 1 : 0
  const waterDone = asNumber(data.water_oz) >= 128 ? 1 : 0
  return Math.round(((boolCompleted + studyDone + waterDone) / 7) * 100)
}

export function normalizeChecklistRow(row, mapping) {
  const today = format(new Date(), 'yyyy-MM-dd')
  const read = (key) => row?.[mapping[key] ?? key]

  const normalized = {
    id: read('id') ?? null,
    date: read('date') ?? today,
    lift: asBoolean(read('lift')),
    mma: asBoolean(read('mma')),
    protein_150g: asBoolean(read('protein_150g')),
    fiber: asBoolean(read('fiber')),
    meditation: asBoolean(read('meditation')),
    study_blocks: asNumber(read('study_blocks')),
    water_oz: asNumber(read('water_oz')),
    notes: typeof read('notes') === 'string' ? read('notes') : '',
    completion_pct: asNumber(read('completion_pct')),
  }

  if (!normalized.completion_pct) {
    normalized.completion_pct = computeCompletion(normalized)
  }

  return normalized
}

export function toChecklistPayload(mapping, logicalData) {
  const payload = {}
  const keys = [
    'date',
    'lift',
    'mma',
    'protein_150g',
    'fiber',
    'meditation',
    'study_blocks',
    'water_oz',
    'completion_pct',
    'notes',
  ]

  for (const key of keys) {
    payload[mapping[key] ?? key] = logicalData[key]
  }

  return payload
}
