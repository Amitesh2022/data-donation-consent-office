import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export type ConsentRecord = { id: number; title: string; owner: string; status: 'Draft' | 'Review' | 'Approved'; priority: 'Low' | 'Medium' | 'High' }

export const useConsentStore = defineStore('data-donation-consents', () => {
  const records = ref<ConsentRecord[]>([])
  const query = ref('')
  const loading = ref(false)
  const error = ref('')
  const approvedShare = computed(() => records.value.length ? Math.round(records.value.filter((item) => item.status === 'Approved').length / records.value.length * 100) : 0)
  const urgent = computed(() => records.value.filter((item) => item.priority === 'High').length)
  const visibleConsentRecords = computed(() => records.value.filter((item) => `${item.title} ${item.owner} ${item.status}`.toLowerCase().includes(query.value.toLowerCase())).sort((a, b) => a.title.localeCompare(b.title)))

  async function load() {
    loading.value = true; error.value = ''
    try { const response = await fetch('/api/items'); if (!response.ok) throw new Error(); records.value = await response.json() }
    catch { error.value = 'Consent information is temporarily unavailable.' }
    finally { loading.value = false }
  }

  async function addConsentRecord() {
    error.value = ''
    const response = await fetch('/api/items', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: 'New data donation consent', owner: 'Consent Support Team', status: 'Draft', priority: 'Medium' }) })
    if (!response.ok) { error.value = 'The consent record could not be saved.'; return }
    records.value.push(await response.json())
  }

  async function advanceConsentRecord(item: ConsentRecord) {
    const status = item.status === 'Draft' ? 'Review' : 'Approved'
    const response = await fetch(`/api/items/${item.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...item, status }) })
    if (!response.ok) { error.value = 'The consent record could not be updated.'; return }
    const updated = await response.json()
    records.value = records.value.map((entry) => entry.id === updated.id ? updated : entry)
  }

  return { records, query, visibleConsentRecords, loading, error, approvedShare, urgent, load, addConsentRecord, advanceConsentRecord }
})
