import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useConsentStore } from './store'
describe('consent record store', () => { beforeEach(() => setActivePinia(createPinia())); it('loads consent records from the Java API', async () => { vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => [{ id: 1, title: 'Health research consent', owner: 'Data Trust', status: 'Approved', priority: 'Low' }] })); const store = useConsentStore(); await store.load(); expect(store.records).toHaveLength(1); expect(store.approvedShare).toBe(100) }) })
