<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { RouterLink, RouterView } from 'vue-router'
import { useConsentStore } from './store'
const store = useConsentStore()
const { approvedShare, records, urgent } = storeToRefs(store)
onMounted(store.load)
</script>

<template><div class="shell"><aside><div class="brand">DataKind<span>trusted data donation consent</span></div><nav><RouterLink to="/">Consent records</RouterLink><RouterLink to="/insights">Participant rights</RouterLink></nav><div class="health"><i /> Java consent service connected</div></aside><main><header><div><span class="eyebrow">Trusted consent for public-interest data sharing</span><h1>Data Donation Consent Office</h1></div><button @click="store.addConsentRecord">Add consent record</button></header><section class="summary"><article><small>Active consents</small><strong>{{ approvedShare }}%</strong><div class="bar"><span :style="{ width: `${approvedShare}%` }" /></div></article><article><small>People covered</small><strong>{{ records.length }}</strong><p>Shared consent view</p></article><article><small>Withdrawal reviews</small><strong>{{ urgent }}</strong><p>Needs steward attention</p></article></section><RouterView /></main></div></template>
