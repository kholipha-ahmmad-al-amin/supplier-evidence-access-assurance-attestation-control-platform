import { randomUUID } from 'node:crypto';
const transitions = {
  review: { role: 'control_reviewer', predecessor: 'submitted', status: 'reviewed', reference: 'reviewReference' },
  endorse: { role: 'assurance_authority', predecessor: 'reviewed', status: 'endorsed', reference: 'endorsementReference' },
  attest: { role: 'evidence_custodian', predecessor: 'endorsed', status: 'attested', reference: 'attestationReference' },
  close: { role: 'compliance_closer', predecessor: 'attested', status: 'closed', reference: 'closureReference' }
};
const text = (value, label) => { if (typeof value !== 'string' || !value.trim()) throw new Error(`${label} is required`); return value.trim(); };
const actor = (value) => ({ id: text(value?.id, 'actor id'), role: text(value?.role, 'actor role') });
const copy = (value) => JSON.parse(JSON.stringify(value));
export class AssuranceAttestationService {
  constructor(store, clock = () => new Date().toISOString()) { this.store = store; this.clock = clock; }
  list() { return this.store.read().attestations.map(copy); }
  submit(input, suppliedActor) { const submitter = actor(suppliedActor); if (submitter.role !== 'attestation_submitter') throw new Error('actor role attestation_submitter is required to submit an attestation'); const now = this.clock(); const item = { id: randomUUID(), supplier: text(input?.supplier, 'supplier'), evidenceReference: text(input?.evidenceReference, 'evidence reference'), controlStatement: text(input?.controlStatement, 'control statement'), coveragePeriod: text(input?.coveragePeriod, 'coverage period'), status: 'submitted', createdAt: now, updatedAt: now, auditEvents: [this.#event('attestation_submitted', submitter, now, { coveragePeriod: input.coveragePeriod.trim() })] }; const snapshot = this.store.read(); snapshot.attestations.push(item); this.store.write(snapshot); return copy(item); }
  review(id, input, suppliedActor) { return this.#move(id, 'review', input, suppliedActor); }
  endorse(id, input, suppliedActor) { return this.#move(id, 'endorse', input, suppliedActor); }
  attest(id, input, suppliedActor) { return this.#move(id, 'attest', input, suppliedActor); }
  close(id, input, suppliedActor) { return this.#move(id, 'close', input, suppliedActor); }
  #move(id, action, input, suppliedActor) { const rule = transitions[action]; const currentActor = actor(suppliedActor); if (currentActor.role !== rule.role) throw new Error(`actor role ${rule.role} is required to ${action}`); const reference = text(input?.[rule.reference], rule.reference.replace(/Reference$/, ' reference')); const snapshot = this.store.read(); const item = snapshot.attestations.find((candidate) => candidate.id === id); if (!item) throw new Error('attestation not found'); if (item.status !== rule.predecessor) throw new Error(`cannot ${action} an attestation in ${item.status} status`); const now = this.clock(); item.status = rule.status; item.updatedAt = now; item[rule.reference] = reference; item.auditEvents.push(this.#event(`attestation_${rule.status}`, currentActor, now, { [rule.reference]: reference })); this.store.write(snapshot); return copy(item); }
  #event(type, currentActor, occurredAt, details) { return { id: randomUUID(), type, actorId: currentActor.id, actorRole: currentActor.role, occurredAt, details }; }
}
